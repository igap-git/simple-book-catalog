export default function debounce(functionToDelay, wait) {
  let timer; 
  return function(...args) { 
    clearTimeout(timer);    
    timer = setTimeout(function() { 
        functionToDelay(...args);
    }, wait);
};
}