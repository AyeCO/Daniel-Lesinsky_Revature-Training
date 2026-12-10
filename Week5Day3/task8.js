function vowels(sent){
  let vow = 0;
  for(i = 0; i < sent.length; i++){
    //if statement for each voel in the string array
    if(sent[i] == 'a' || sent[i] == 'e' || sent[i] == 'i' || sent[i] == 'o' || sent[i] == 'u'){
        vow++;
    }
  }
  return vow;
}

let sent = "This is a sentence.";
console.log(`The string: ${sent} \n has ${vowels(sent)} vowels.`);
