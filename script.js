fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados')
    .then(response => response.json())
    .then(estados => {
        const lista = document.getElementById('estados');

        estados.forEach(estado => {
            const li = document.createElement('li');
            li.textContent = `${estado.nome} (${estado.sigla})`;
            lista.appendChild(li);
        });
    })
    .catch(error => {
        console.error('Erro ao buscar estados:', error);
    });