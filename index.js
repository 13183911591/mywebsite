export function autoScale(selector,options) { 
    const el = document.querySelector(selector);
    const{width,height} = options;
    el.style.transform = 'top left'
    function init() { 
        const scaleX = innerWidth / width;
        const scaleY = innerHeight / height;
        ell.style.transform = `scale(${scaleX},${scaleY})`
    }
    init()
    addEventListener('resize',init)
}