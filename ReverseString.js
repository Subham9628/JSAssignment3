function reverseString(str)
{
  let s="";
  for(let i=str.length-1; i>=0; i--)
  {
    s=s.concat(str[i]);
  }
  return s;

}
let str=prompt("Enter the string");
console.log("The reverse strign of  ",str, " is  ",reverseString(str));

