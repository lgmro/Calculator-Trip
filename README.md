# Calculadora de Emissão de CO²

Projeto de demonstração de uma calculadora de emissões de carbono para viagens rodoviárias no Brasil.

## Visão geral

Esta aplicação permite que o usuário selecione a origem e o destino de uma rota, escolha o modo de transporte e veja a estimativa de emissão de CO² para o percurso.

O projeto utiliza uma base de rotas pré-definida em `js/router-data.js` (RouterDB) para preencher automaticamente a distância entre cidades conhecidas e calcular emissões de acordo com o modo de transporte selecionado.

## Funcionalidades

- Autocomplete de cidades com base nos dados de `RouterDB`
- Preenchimento automático da distância entre origem e destino
- Suporte para modos de transporte: Bicicleta, Carro, Ônibus e Caminhão
- Cálculo de emissões de CO² por quilômetro
- Comparação entre modos de transporte
- Estimativa de créditos de carbono e custo de compensação
- Interface responsiva e sistema de carregamento visual

## Estrutura do projeto

- `index.html` - marcação semântica da página
- `css/style.css` - estilos de layout e componentes
- `js/router-data.js` - base de dados de rotas e utilitários de consulta
- `js/config.js` - configuração global, preenchimento de datalist e autofill de distância
- `js/calculator.js` - lógica de cálculo de emissões e créditos
- `js/ui.js` - funções de renderização, formatação e controle de interface
- `js/app.js` - inicialização da aplicação e manipulação do envio do formulário

## Como usar

1. Abra `index.html` em um navegador compatível.
2. Comece a digitar a origem ou destino e selecione uma cidade da lista de sugestões.
3. A distância será preenchida automaticamente para rotas conhecidas.
4. Escolha o modo de transporte e clique em "Calcular Emissão".
5. Veja os resultados de emissão, comparação entre modos e estimativa de créditos de carbono.

## Observações

- O campo de distância permanece bloqueado por padrão e só é liberado se o usuário marcar "inserir distância manualmente".
- As sugestões de cidades são baseadas nas rotas disponíveis no `RouterDB`.
- O cálculo de créditos de carbono é feito com base em uma taxa fixa de 10.000 kg CO₂ por crédito.

## Licença

Este projeto é uma demonstração e pode ser usado livremente para fins de estudo.
