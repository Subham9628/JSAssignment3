function CountHead(str)
{
    let set=new Set();
    let string=""; 
   for(let i=0; i<str.length; i++)
   {
     let num=0;
     if(set.has(str.charAt(i)))
     {
        continue;
     }
      for(let j=0; j<str.length; j++)
      {
         if(str.charAt(i)===str.charAt(j))
         {
            num++;
         }
      }
      set.add(str.charAt(i));
      if(num!=1)
        string=string+str.charAt(i)+num;
   }
   console.log(string);
   
  
}
CountHead("subsubham");