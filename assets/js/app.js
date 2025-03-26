window.addEventListener('scroll', e => {
    document.body.style.cssText = `--scrollTop: ${this.scrollY}px`;
    
    var scrollTop = this.scrollY;
    var caption = document.querySelector(".caption");
    
    // Рассчитываем значение opacity, уменьшая его от 1 до 0 при скролле до 500px
    var opacity = Math.max(1 - scrollTop / 500, 0);
    caption.style.opacity = opacity;
    
    // Присваиваем слоям(layers) свойство transform
    var scrollMain = Math.max(this.scrollY / -0.42, -1190);
    var main = document.querySelector('.main--layer');
    main.style.transform = `translate3d(0, ${scrollMain}px, 0)`;
    
//    var scroll = Math.max(this.scrollY / -0.58, -862); 
//    var top = document.querySelector('.top--layer');
//    top.style.transform = `translate3d(0, ${scroll}px, 0)`;
    
    var scrollFont = Math.max(this.scrollY / -0.8, -625);
    var font = document.querySelector('.font--layer');
    font.style.transform = `translate3d(0, ${scrollFont}px, 0)`;
    
    var gradient = document.querySelector('.gradient');
    gradient.style.transform = `translate3d(0, ${scrollFont}px, 0)`;
    
//    var scrollContent = Math.max(this.scrollY / -0.9, -555);
//    var content = document.querySelector('.content');
//    content.style.transform = `translate3d(0, ${scrollContent}px, 0)`;
});