let btnMobile = document.querySelector('#btnMenuMobile')
let icon = btnMobile.querySelector('i')
let navMobile = document.querySelector('#navMobile')

navMobile.style.display = 'none'
navMobile.style.opacity = 0
navMobile.style.transition = 'none'
navMobile.style.transform = 'translateY(-10px)'

function fadeIn(element, duration = 300) {
    element.style.display = 'block'
    element.style.transition = 'none'
    element.style.opacity = 0
    element.style.transform = 'translateY(-10px)'

    let start = null
    function animate(time) {
        if (!start) start = time
        let progress = (time - start) / duration
        if (progress > 1) progress = 1

        element.style.opacity = progress
        element.style.transform = `translateY(${(-10 + 10 * progress)}px)`

        if (progress < 1) {
            requestAnimationFrame(animate)
        }
    }
    requestAnimationFrame(animate)
}

function fadeOut(element, duration = 300) {
    let start = null
    function animate(time) {
        if (!start) start = time
        let progress = (time - start) / duration
        if (progress > 1) progress = 1

        element.style.opacity = 1 - progress
        element.style.transform = `translateY(${(0 - 10 * progress)}px)`

        if (progress < 1) {
            requestAnimationFrame(animate)
        } else {
            element.style.display = 'none'
        }
    }
    requestAnimationFrame(animate)
}

btnMobile.addEventListener('click', function(){
    if (navMobile.style.display === 'none') {
        fadeIn(navMobile, 300)
        icon.classList.remove('bi-list')
        icon.classList.add('bi-x-lg')
    } else {
        fadeOut(navMobile, 300)
        icon.classList.remove('bi-x-lg')
        icon.classList.add('bi-list')
    }
})
