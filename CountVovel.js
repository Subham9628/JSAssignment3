function countVovel(str)
{  let count=0;
    for(let ch of str)
    {
        if(ch==='A'||ch==='E'||ch==='I'|| ch==='O' || ch==='U' || ch==='a' || ch==='e'||ch==='i'|| ch==='o' || ch==='u')
            count++;
    }
    return count;
}
let str=prompt("Enter the string ");
console.log("Number of Vovel in ",str ,"is",countVovel(str));
