let str=prompt("Enter the string ");
let arr=new Array(2);
let a=0,b=0;
for(let a=0; a<str.length; a++)
{
    if(str.charAt(a)==='A')
        a++;
    if(str.charAt(a)==='D')
        b++;
}
arr[0]=a;
arr[1]=b;

console.log(arr);
