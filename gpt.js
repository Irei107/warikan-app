const payments=[];//支払いの記録
const members=[];//登録されているメンバー

const confirmButton=document.getElementById("confirmButton")

confirmButton.addEventListener("click",function(){
    const nameInput=document.getElementById("group-name"); //groupnameを取り出す

    const groupNameDisplay=document.getElementById("groupNameDisplay");

    if (nameInput.value.trim()==""){
        return;
    }

    groupNameDisplay.textContent=nameInput.value;
    nameInput.value="";


})


//削除関数
function addDeleteButton(li,deletefunction){
    const deleteButton=document.createElement("button");
    deleteButton.textContent="削除";

    deleteButton.addEventListener("click",function(){
        li.remove();
        deletefunction();
    });

    li.appendChild(deleteButton);
}





const addButton=document.getElementById("addButton");//buttonを設定

addButton.addEventListener("click",function(){
    const nameInput = document.getElementById("nameInput");//名前を取り出す
    
    if(nameInput.value.trim()==""){
        return;
    }
    
    const li=document.createElement("li");//li作る
   
    li.textContent=nameInput.value;//liにnameを追加、入力欄の中身をvalueで取り出す
    
    const name=nameInput.value;
    


 
    const nameListDisplay=document.getElementById("nameListDisplay")
    nameListDisplay.appendChild(li);

    members.push(nameInput.value)
    const payerInput=document.getElementById("payerInput");

    const option=document.createElement("option");
    option.value=nameInput.value;
    option.textContent=nameInput.value;

    payerInput.appendChild(option);

    addDeleteButton(li,function(){
        const index=members.indexOf(name);

        if(index !== -1){
            members.splice(index,1);
        }

        for(let i=payments.length-1;i>=0;i--){
            if(payments[i].name==name){
                payments[i].li.remove();
                payments.splice(i,1);
            }
         }

        option.remove();
    });
    nameInput.value = "";

    
   
});

const paymentButton=document.getElementById("paymentButton");

paymentButton.addEventListener("click",function(){
    const payerInput=document.getElementById("payerInput");
    const moneyInput=document.getElementById("moneyInput");
    const money=Number(moneyInput.value);

    if(payerInput.value==""|| moneyInput.value==""|| money<=0){
        return;
    }
    
    const li =document.createElement("li");
    const text=payerInput.value+"が"+money+"円を支払いました";
    li.textContent=text;
    
    const paymentListDisplay=document.getElementById("paymentListDisplay");

    const payment=({
        name:payerInput.value,
        money:money,
        li:li
    });

    payments.push(payment);

    addDeleteButton(li,function(){
        const index=payments.indexOf(payment);
        if(index != -1){
            payments.splice(index,1);
         } //spliceは配列のpaymentIndex番目から一件削除する処理

         
        });


    paymentListDisplay.appendChild(li);

    
    

    payerInput.value="";
    moneyInput.value="";

});


const calculateButton=document.getElementById("calculateButton");

calculateButton.addEventListener("click",function(){
    const resultList=document.getElementById("resultList");
    resultList.innerHTML="";


    
    if(members.length==0){
        return;
    }

    const memberPayments=[];
    for(let i=0;i<members.length;i++){
        let totalMoney=0;
        for(let j=0;j<payments.length;j++){
            if(members[i]==payments[j].name){
                totalMoney=totalMoney+payments[j].money
            }
        }

        memberPayments.push({
            name:members[i],
            money:totalMoney
        })
    }

    let total=0;

    for(let i=0;i<memberPayments.length;i++){
        total=total+memberPayments[i].money;
    }
    const numberOfPeople=members.length;
    const one=total/numberOfPeople;
    
    const receiver=[];
    const payer=[];
    for(let i =0;i<memberPayments.length;i++){
       const dif=memberPayments[i].money-one;
       
       if(dif<0){
        payer.push({
            name:memberPayments[i].name,
            money:Math.abs(dif)
        })
       }
       else if(dif==0){
        continue;
       }
       else{
        receiver.push({
            name:memberPayments[i].name,
            money:dif
        })
       }


    }

    if(payer.length>0){
        let nowMoney=payer[0].money;
        let i=0;
        let j=0;
        while(true){
            while(true){
                if(i==payer.length){
                    break;
                }
                const li =document.createElement("li");
                const paymentMoney=Math.min(nowMoney,receiver[j].money);
                const text=payer[i].name+"->"+receiver[j].name+":"+paymentMoney+"円支払う";
                li.textContent=text;
                
                
                resultList.appendChild(li);
                
               
                nowMoney=nowMoney-paymentMoney;
                receiver[j].money=receiver[j].money-paymentMoney;

                if(nowMoney<=0){
                    i++;
                    if(i<payer.length){
                        nowMoney=payer[i].money;
                    }
                }
                if(receiver[j].money==0){
                    j++;
                    if(j==receiver.length){
                        break;

                    }
                }
            }
            break;
        }
    }


})


