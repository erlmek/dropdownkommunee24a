const arr = [ {"name" : "xa"}, {"name" : "b"}, {"name" : "c"}];

console.log(arr);

arr.sort((a,b) => a.name > b.name ? 1 : -1);
console.log(arr);

