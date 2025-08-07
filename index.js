let boxes=document.querySelectorAll('.a');
let input=document.getElementById('inp');
let eql=document.getElementById("e");
let result="";
boxes.forEach((a,i)=>{
    a.addEventListener('click',()=>{
        let value=a.innerText;
        if(value=='=')return;
        if(value=='AC'){
            value='';
            result='';
        }
        if(value=='X'){
            result=result.slice(0,-1);
        }
        else{
        
        
        result+=value;
        } 
        input.value=result 
        
    })
})
 eql.addEventListener('click',()=>{
        input.value=eval(result);
        result=input.value;
      })
 