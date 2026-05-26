var menuData = {
    categorias: ['Promoções', 'Hambúrgueres', 'Pizzas', 'Churrasco', 'Prato Feito', 'Porções', 'Sucos', 'Bebidas sem Álcool', 'Cervejas', 'Drinks com Álcool', 'Sobremesas'],
    productos: {
        'Promoções': [
            {
                nombre: 'Combo Burger',
                descripcion: '2 X-Burger + batata frita + refrigerante',
                precio: '50,00',
                imagen: 'assets/promoções/promo1.webp',
                esPromo: true
            },
            {
                nombre: 'Pizza + Refrigerante',
                descripcion: 'Pizza grande + refri 2L',
                precio: '60,00',
                imagen: 'assets/promoções/promo2.webp',
                esPromo: true
            }
        ],
        Hambúrgueres: [
            {
                nombre: 'X-Burguer',
                descripcion: 'O clássico hambúrguer com um suculento blend de carne bovina e muito queijo derretido no pão brioche.',
                precio: '28,00',
                imagen: 'assets/hamburgueres/x-burger.webp'
            },
            {
                nombre: 'X-Bacon',
                descripcion: 'Hambúrguer com blend de carne bovina, muito queijo derretido e fatias crocantes de bacon premium no pão selado na manteiga.',
                precio: '32,00',
                imagen: 'assets/hamburgueres/x-bacon.webp'
            },
            {
                nombre: 'X-Salada',
                descripcion: 'Hambúrguer de carne bovina grelhada com queijo, alface fresca, rodelas de tomate e maionese da casa no pão brioche.',
                precio: '30,00',
                imagen: 'assets/hamburgueres/x-salada.webp'
            },
            {
                nombre: 'X-Tudo',
                descripcion: 'A experiência completa: blend bovino, bacon, ovo, presunto, queijo, alface, tomate e maionese especial.',
                precio: '38,00',
                imagen: 'assets/hamburgueres/x-tudo.webp'
            }
        ],
        Pizzas: [
            {
                nombre: 'Pizza Marguerita',
                descripcion: 'O clássico napolitano com molho de tomate, muçarela, rodelas de tomate fresco, manjericão e azeite de oliva.',
                precio: '45,00',
                imagen: 'assets/pizzas/marguerita.webp'
            },
            {
                nombre: 'Pizza de Calabresa',
                descripcion: 'Molho de tomate artesanal, muçarela, fatias de calabresa defumada especial, cebola fresca e azeitonas pretas.',
                precio: '48,00',
                imagen: 'assets/pizzas/calabresa.webp'
            },
            {
                nombre: 'Pizza Portuguesa',
                descripcion: 'Molho de tomate, muçarela, presunto cozido, ovos cozidos picados, cebola, ervilhas e azeitonas.',
                precio: '52,00',
                imagen: 'assets/pizzas/portuguesa.webp'
            },
            {
                nombre: 'Pizza Quatro Queijos',
                descripcion: 'Uma rica combinação de muçarela, provolone, gorgonzola e catupiry original sobre molho de tomate.',
                precio: '55,00',
                imagen: 'assets/pizzas/quatro-queijos.webp'
            }
        ],
        Churrasco: [
            {
                nombre: 'Picanha Premium',
                descripcion: 'Corte nobre de picanha grelhada no ponto certo, servida com sal grosso, farofa e vinagrete.',
                precio: '65,00',
                imagen: 'assets/churrasco/picanha.webp'
            },
            {
                nombre: 'Costela Assada',
                descripcion: 'Costela bovina assada lentamente na brasa até ficar extremamente macia e suculenta.',
                precio: '58,00',
                imagen: 'assets/churrasco/costela.webp'
            },
            {
                nombre: 'Linguiça na Brasa',
                descripcion: 'Linguiça artesanal defumada e grelhada na brasa, perfeita para acompanhar farofa e vinagrete.',
                precio: '35,00',
                imagen: 'assets/churrasco/linguiça.webp'
            },
            {
                nombre: 'Espetinho de Carne',
                descripcion: 'Espetinho clássico de carne bovina selecionada, grelhado na brasa e servido com farofa especial.',
                precio: '18,00',
                imagen: 'assets/churrasco/espetinho-de-carne.webp'
            }
        ],
        'Prato Feito': [
            {
                nombre: 'Prato Feito de Carne',
                descripcion: 'Tradicional prato feito com bife acebolado suculento, arroz soltinho, feijão carioca saboroso, batata frita e salada.',
                precio: '26,00',
                imagen: 'assets/prato-feito/pf-de-carne.webp'
            },
            {
                nombre: 'Prato Feito de Frango',
                descripcion: 'Filé de frango grelhado douradinho, arroz, feijão, batata frita crocante e salada fresca do dia.',
                precio: '24,00',
                imagen: 'assets/prato-feito/pf-de-frango.webp'
            },
            {
                nombre: 'Prato Feito de Linguiça',
                descripcion: 'Linguiça grelhada na chapa servida com arroz branco, feijão caseiro, ovo frito e batata frita.',
                precio: '22,00',
                imagen: 'assets/prato-feito/pf-de-linguiça.webp'
            },
            {
                nombre: 'Prato Feito de Peixe',
                descripcion: 'Filé de peixe empanado super crocante, servido com arroz, feijão, batata frita e gomos de limão.',
                precio: '28,00',
                imagen: 'assets/prato-feito/pf-de-peixe.webp'
            }
        ],
        'Porções': [
            {
                nombre: 'Coxinha de Frango',
                descripcion: 'Porção de coxinhas douradas e crocantes, recheadas com frango desfiado temperado e catupiry cremoso.',
                precio: '18,00',
                imagen: 'assets/porções/Coxinha.webp'
            },
            {
                nombre: 'Batata Frita Especial',
                descripcion: 'Batatas fritas super crocantes por fora e macias por dentro, salpicadas com sal no ponto certo.',
                precio: '20,00',
                imagen: 'assets/porções/batata-frita.webp'
            },
            {
                nombre: 'Batata Frita com Cheddar e Bacon',
                descripcion: 'Porção generosa de batatas fritas crocantes cobertas com molho cheddar cremoso e bacon picadinho.',
                precio: '28,00',
                imagen: 'assets/porções/batata-com-cheddar.webp'
            },
            {
                nombre: 'Calabresa Acebolada',
                descripcion: 'Porção de calabresa fatiada e grelhada na chapa com muita cebola caramelizada.',
                precio: '25,00',
                imagen: 'assets/porções/calabresa-acebolada.webp'
            }
        ],
        Sucos: [
            {
                nombre: 'Suco de Laranja',
                descripcion: 'Suco 100% natural espremido na hora com laranjas selecionadas e doces da estação.',
                precio: '8,00',
                imagen: 'assets/sucos/laranja.webp'
            },
            {
                nombre: 'Suco de Limão',
                descripcion: 'Limonada natural feita com limões frescos espremidos, ideal para refrescar o seu dia.',
                precio: '7,00',
                imagen: 'assets/sucos/limão.webp'
            },
            {
                nombre: 'Suco de Abacaxi',
                descripcion: 'Suco natural de abacaxi fresco batido na hora, super refrescante e doce no ponto certo.',
                precio: '8,00',
                imagen: 'assets/sucos/abacaxi.webp'
            },
            {
                nombre: 'Suco de Maracujá',
                descripcion: 'Suco natural de maracujá concentrado, cremoso e batido na hora com gelo.',
                precio: '9,00',
                imagen: 'assets/sucos/maracujá.webp'
            }
        ],
        'Bebidas sem Álcool': [
            {
                nombre: 'Coca-Cola Original',
                descripcion: 'Lata de Coca-Cola original de 350ml bem gelada para acompanhar a sua refeição.',
                precio: '6,00',
                imagen: 'assets/bebidas-sem-alcool/coca-cola.webp'
            },
            {
                nombre: 'Guaraná Antarctica',
                descripcion: 'Lata do autêntico refrigerante sabor guaraná da Amazônia de 350ml super gelado.',
                precio: '6,00',
                imagen: 'assets/bebidas-sem-alcool/guarana-antarctica.webp'
            },
            {
                nombre: 'Água sem Gás',
                descripcion: 'Água mineral natural sem gás em garrafa de 500ml.',
                precio: '4,00',
                imagen: 'assets/bebidas-sem-alcool/agua-sem-gas.webp'
            },
            {
                nombre: 'Água com Gás',
                descripcion: 'Água mineral refrescante com gás em garrafa de 500ml.',
                precio: '4,50',
                imagen: 'assets/bebidas-sem-alcool/agua-com-gas.webp'
            }
        ],
        Cervejas: [
            {
                nombre: 'Cerveja Heineken',
                descripcion: 'Cerveja premium lager puro malte de 350ml com seu sabor marcante tradicional.',
                precio: '10,00',
                imagen: 'assets/cervejas/heineken.webp'
            },
            {
                nombre: 'Cerveja Stella Artois',
                descripcion: 'Cerveja premium de 350ml com aroma suave e final refrescante.',
                precio: '9,00',
                imagen: 'assets/cervejas/stella-artois.webp'
            },
            {
                nombre: 'Cerveja Brahma',
                descripcion: 'Cerveja pilsen brasileira clássica de 350ml, muito leve e extremamente gelada.',
                precio: '7,00',
                imagen: 'assets/cervejas/brahma.webp'
            },
            {
                nombre: 'Cerveja Skol',
                descripcion: 'Cerveja pilsen de 350ml, a cerveja que desce redondo, servida estupidamente gelada.',
                precio: '6,00',
                imagen: 'assets/cervejas/skol.webp'
            }
        ],
        Drinks: [
            {
                nombre: 'Caipirinha de Limão',
                descripcion: 'A clássica caipirinha brasileira feita com cachaça premium, limão fresco, açúcar e muito gelo.',
                precio: '15,00',
                imagen: 'assets/drinks/caipirinha.webp'
            },
            {
                nombre: 'Caipivodka de Limão',
                descripcion: 'Deliciosa caipirinha feita com vodka selecionada, limão espremido na hora e gelo triturado.',
                precio: '18,00',
                imagen: 'assets/drinks/caipivodka.webp'
            },
            {
                nombre: 'Drink Aperol Spritz',
                descripcion: 'Clássico drink refrescante feito com Aperol, espumante prosecco, água com gás e uma rodela de laranja.',
                precio: '22,00',
                imagen: 'assets/drinks/aperol-spritz.webp'
            },
            {
                nombre: 'Gin Tônica Clássico',
                descripcion: 'Drink sofisticado preparado com gin importado, água tônica de qualidade, rodelas de limão e zimbro.',
                precio: '24,00',
                imagen: 'assets/drinks/gin-tônica.webp'
            }
        ],
        Sobremesas: [
            {
                nombre: 'Copo de Açaí Especial',
                descripcion: 'Delicioso açaí cremoso na tigela acompanhado de banana fatiada, morangos frescos, granola crocante e leite condensado.',
                precio: '16,00',
                imagen: 'assets/sobremesas/Açai.webp'
            },
            {
                nombre: 'Pudim de Leite Condensado',
                descripcion: 'A clássica fatia de pudim de leite caseiro super cremoso com calda de caramelo brilhante.',
                precio: '10,00',
                imagen: 'assets/sobremesas/pudim.webp'
            },
            {
                nombre: 'Mousse de Maracujá',
                descripcion: 'Mousse aerada e cremosa de maracujá, servida com uma deliciosa calda de sementes da própria fruta.',
                precio: '12,00',
                imagen: 'assets/sobremesas/mousse-de-maracuja.webp'
            },
            {
                nombre: 'Brigadeiro Gourmet',
                descripcion: 'Unidade de brigadeiro tradicional de chocolate belga, feito com leite condensado premium e granulado especial.',
                precio: '4,00',
                imagen: 'assets/sobremesas/brigadeiro.webp'
            },
            {
                nombre: 'Taça de Sorvete Misto',
                descripcion: 'Deliciosa taça com três bolas de sorvete cremoso nos sabores morango, chocolate e creme.',
                precio: '14,00',
                imagen: 'assets/sobremesas/sorvete.webp'
            }
        ]
    }
};

/* ===== ICONOS SVG PARA CADA TIPO ===== */
var iconosSVG = {
    sandwich: '<svg viewBox="0 0 24 24"><path d="M3 6C3 4.9 3.9 4 5 4H19C20.1 4 21 4.9 21 6V8C21 9.1 20.1 10 19 10H5C3.9 10 3 9.1 3 8V6ZM4 12H20L19 20H5L4 12ZM7 6H9V8H7V6ZM11 6H13V8H11V6Z"/></svg>',
    burger: '<svg viewBox="0 0 24 24"><path d="M5 10C5 6.13 8.13 3 12 3S19 6.13 19 10H5ZM4 12H20C20.55 12 21 12.45 21 13S20.55 14 20 14H4C3.45 14 3 13.55 3 13S3.45 12 4 12ZM5 16H19C19.55 16 20 16.45 20 17V18C20 19.66 18.66 21 17 21H7C5.34 21 4 19.66 4 18V17C4 16.45 4.45 16 5 16Z"/></svg>',
    pizza: '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22S22 17.52 22 12S17.52 2 12 2ZM12 4C12.33 4 12.67 4.02 13 4.06L12 8L11 4.06C11.33 4.02 11.67 4 12 4ZM4.06 13L8 12L4.06 11C4.02 11.33 4 11.67 4 12S4.02 12.67 4.06 13ZM12 20C11.67 20 11.33 19.98 11 19.94L12 16L13 19.94C12.67 19.98 12.33 20 12 20ZM8.5 8.5L6.34 5.34C7.1 4.62 8.02 4.08 9.04 3.76L8.5 8.5ZM15.5 8.5L14.96 3.76C15.98 4.08 16.9 4.62 17.66 5.34L15.5 8.5ZM19.94 11L16 12L19.94 13C19.98 12.67 20 12.33 20 12S19.98 11.33 19.94 11ZM15.5 15.5L17.66 18.66C16.9 19.38 15.98 19.92 14.96 20.24L15.5 15.5ZM8.5 15.5L9.04 20.24C8.02 19.92 7.1 19.38 6.34 18.66L8.5 15.5Z"/></svg>',
    postre: '<svg viewBox="0 0 24 24"><path d="M12 2C9.24 2 7 4.24 7 7C7 8.4 7.6 9.65 8.56 10.54L6 18H18L15.44 10.54C16.4 9.65 17 8.4 17 7C17 4.24 14.76 2 12 2ZM12 4C13.66 4 15 5.34 15 7S13.66 10 12 10S9 8.66 9 7S10.34 4 12 4ZM8.8 16L9.6 13.5H14.4L15.2 16H8.8Z"/></svg>',
    bebida: '<svg viewBox="0 0 24 24"><path d="M6 2V4H8V4.29L5.28 20.24C5.1 21.24 5.88 22 6.88 22H17.12C18.12 22 18.9 21.24 18.72 20.24L16 4.29V4H18V2H6ZM9.32 8H14.68L15.08 10H8.92L9.32 8ZM8.12 14H15.88L16.28 16H7.72L8.12 14ZM7.44 18H16.56L16.88 20H7.12L7.44 18Z"/></svg>'
};

/* ===== REFERENCIAS DOM ===== */
var listaCategorias = document.getElementById('listaCategorias');
var contenedorMenu = document.getElementById('contenedorMenu');
var scrollBloqueado = false;

/* ===== RENDERIZAR CATEGORIAS ===== */
function renderCategorias() {
    listaCategorias.innerHTML = '';
    menuData.categorias.forEach(function (cat, index) {
        var btn = document.createElement('button');
        btn.className = 'categorias__btn' + (index === 0 ? ' categorias__btnActivo' : '');
        btn.textContent = cat;
        btn.setAttribute('data_cat', cat);
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
        btn.addEventListener('click', function () {
            seleccionarCategoria(cat);
        });
        listaCategorias.appendChild(btn);
    });
}

/* ===== SELECCIONAR CATEGORIA ===== */
function seleccionarCategoria(cat) {
    scrollBloqueado = true;

    /* Actualizar estado visual de botones */
    var botones = listaCategorias.querySelectorAll('.categorias__btn');
    for (var i = 0; i < botones.length; i++) {
        var btn = botones[i];
        if (btn.getAttribute('data_cat') === cat) {
            btn.classList.add('categorias__btnActivo');
            btn.setAttribute('aria-selected', 'true');
            /* Centrar boton en el scroll horizontal */
            btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        } else {
            btn.classList.remove('categorias__btnActivo');
            btn.setAttribute('aria-selected', 'false');
        }
    }

    /* Scroll vertical a la seccion correspondiente */
    var seccion = document.getElementById('grupo_' + cat);
    if (seccion) {
        var catAltura = document.querySelector('.categorias').offsetHeight;
        var destino = seccion.offsetTop - catAltura - 6;
        window.scrollTo({ top: destino, behavior: 'smooth' });
    }

    /* Desbloquear el scroll spy despues de un momento */
    setTimeout(function () {
        scrollBloqueado = false;
    }, 800);
}

/* ===== RENDERIZAR MENU ===== */
function renderMenu() {
    contenedorMenu.innerHTML = '';

    menuData.categorias.forEach(function (cat) {
        var grupo = document.createElement('div');
        grupo.className = 'menu__grupo';
        grupo.id = 'grupo_' + cat;

        /* Encabezado de categoria */
        var encabezado = document.createElement('div');
        encabezado.className = 'menu__encabezado';

        var titulo = document.createElement('h2');
        titulo.className = 'menu__titulo';
        titulo.textContent = cat;

        var linea = document.createElement('div');
        linea.className = 'menu__linea';

        var puntos = document.createElement('div');
        puntos.className = 'menu__puntos';
        puntos.setAttribute('aria-hidden', 'true');
        for (var p = 0; p < 3; p++) {
            var punto = document.createElement('span');
            punto.className = 'menu__punto';
            puntos.appendChild(punto);
        }

        encabezado.appendChild(titulo);
        encabezado.appendChild(linea);
        encabezado.appendChild(puntos);

        /* Grid de productos */
        var grid = document.createElement('div');
        grid.className = 'menu__grid';

        var productos = menuData.productos[cat];
        for (var i = 0; i < productos.length; i++) {
            var prod = productos[i];
            grid.appendChild(crearCard(prod));
        }

        grupo.appendChild(encabezado);
        grupo.appendChild(grid);
        contenedorMenu.appendChild(grupo);
    });
}

/* ===== CREAR CARD DE PRODUCTO ===== */
function crearCard(prod) {
    var card = document.createElement('article');
    card.className = 'card';
    if (prod.esPromo) {
        card.classList.add('card--promo');
    }

    /* Imagen */
    var imagen = document.createElement('div');
    imagen.className = 'card__imagen';

    var fondo = document.createElement('div');
    fondo.className = 'card__imagenFondo';
    fondo.style.backgroundImage = 'url("assets/fondo_card.webp")';
    fondo.style.backgroundSize = 'cover';
    fondo.style.backgroundPosition = 'center';

    var overlay = document.createElement('div');
    overlay.className = 'card__imagenOverlay';

    var imgProd = document.createElement('img');
    imgProd.src = prod.imagen;
    imgProd.className = 'card__productoImg';
    imgProd.alt = prod.nombre;

    imagen.appendChild(fondo);
    imagen.appendChild(overlay);
    imagen.appendChild(imgProd);

    /* Contenido */
    var contenido = document.createElement('div');
    contenido.className = 'card__contenido';

    var nombre = document.createElement('h3');
    nombre.className = prod.esPromo ? 'card__nombre--promo' : 'card__nombre';
    nombre.textContent = prod.nombre;

    var descripcion = document.createElement('p');
    descripcion.className = prod.esPromo ? 'card__descripcion--promo' : 'card__descripcion';
    descripcion.textContent = prod.descripcion;

    var precio = document.createElement('span');
    precio.className = prod.esPromo ? 'card__precio--promo' : 'card__precio';
    precio.textContent = 'R$ ' + prod.precio;

    contenido.appendChild(nombre);
    contenido.appendChild(descripcion);
    contenido.appendChild(precio);

    card.appendChild(imagen);
    card.appendChild(contenido);

    return card;
}

/* ===== SCROLL SPY CON INTERSECTIONOBSERVER ===== */
function iniciarScrollSpy() {
    var opciones = {
        rootMargin: '-20% 0px -40% 0px',
        threshold: 0
    };

    var observer = new IntersectionObserver(function (entries) {
        /* Si el scroll foi provocado por click, não atualizar */
        if (scrollBloqueado) return;

        for (var i = 0; i < entries.length; i++) {
            var entry = entries[i];
            if (entry.isIntersecting) {
                var cat = entry.target.id.replace('grupo_', '');
                var botones = listaCategorias.querySelectorAll('.categorias__btn');
                for (var j = 0; j < botones.length; j++) {
                    var btn = botones[j];
                    if (btn.getAttribute('data_cat') === cat) {
                        btn.classList.add('categorias__btnActivo');
                        btn.setAttribute('aria-selected', 'true');
                        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    } else {
                        btn.classList.remove('categorias__btnActivo');
                        btn.setAttribute('aria-selected', 'false');
                    }
                }
                break;
            }
        }
    }, opciones);

    var grupos = contenedorMenu.querySelectorAll('.menu__grupo');
    for (var i = 0; i < grupos.length; i++) {
        observer.observe(grupos[i]);
    }
}

/* ===== INICIALIZACION ===== */
renderCategorias();
renderMenu();
iniciarScrollSpy();