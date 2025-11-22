document.addEventListener('DOMContentLoaded', function(){
    const botones = document.querySelectorAll('.btn');

    botones.forEach(btn => {
        btn.addEventListener('click', () => {
            const contenido = btn.nextElementSibling;
            const abierto = contenido.classList.contains('abierto');

            document.querySelectorAll('.contenido').forEach(c => {
                c.classList.remove('abierto');
                c.style.maxHeight = null;
            });
            document.querySelectorAll('.btn').forEach(b => b.classList.remove('abierto'));

            if(!abierto){
                contenido.classList.add('abierto');
                btn.classList.add('abierto');
                contenido.style.maxHeight = contenido.scrollHeight + 'px';
            }
        });
    });
});
