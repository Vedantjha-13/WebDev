const requestUrl='https://api.github.com/users/vedantjha-13'
    const xhr=new XMLHttpRequest(); //xmlhttprequest is converted into obj
    xhr.open('GET',requestUrl); //type of request called

    xhr.onreadystatechange=function(){ 
        console.log(xhr.readyState);
        if(xhr.readyState===4){
            const data= JSON.parse(this.responseText)

            const link = document.querySelector('#link').addEventListener('click',function(){
                document.getElementById('l').innerHTML=`<a href="${data.html_url}"target="_blank">Open github<\a>`});
            const followers = document.querySelector('#followers').addEventListener('click',function(){
                document.getElementById('f').innerHTML=data.followers;
                })
        }
    }
    xhr.send();