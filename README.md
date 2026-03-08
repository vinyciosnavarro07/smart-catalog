
# 📱 Catálogo Interativo Mobile com Listagem de Produtos por Categoria

## 📌 Descrição do Projeto

Este projeto consiste no desenvolvimento de um aplicativo mobile utilizando **React Native com Expo**, com o objetivo de apresentar um catálogo de produtos de uma loja virtual.

A aplicação consome dados de uma **API REST externa**, exibindo produtos organizados por categorias masculinas e femininas. O usuário pode navegar entre as telas, visualizar detalhes dos produtos e realizar logout da aplicação.

O projeto foi desenvolvido como atividade da disciplina **Mobile Development**, aplicando conceitos de consumo de APIs, navegação entre telas e organização de componentes em aplicações mobile.

----------

# 🚀 Tecnologias Utilizadas

As seguintes tecnologias foram utilizadas no desenvolvimento do projeto:

-   **React Native**
    
-   **Expo**
    
-   **Axios** (consumo de API REST)
    
-   **Expo Router / React Navigation**
    
-   **TypeScript**
    
-   **React Hooks**
    

API utilizada:

-   [https://dummyjson.com/docs](https://dummyjson.com/docs)
    

----------

# 📂 Estrutura do Projeto

A organização do projeto segue uma separação de responsabilidades entre telas, componentes e serviços.


├── app
│   ├── index.tsx
│   ├── products.tsx
│   ├── productsDetails.tsx
│   └── settings.tsx
│
├── src
│   ├── components
│   │   └── ProductCard
│   │
│   ├── screens
│   │   ├── loginScreen
│   │   ├── productsScreen
│   │   ├── productDetailsScreen
│   │   └── settingScreen
│   │
│   └── services
│       └── api.ts
│
└── assets
    └── screenshots

Essa estrutura facilita a manutenção e reutilização de componentes.

----------

# ⚙️ Funcionalidades

O aplicativo possui as seguintes funcionalidades:

✔ Tela de **Login** com validação de campos  
✔ **Listagem de produtos por categoria**  
✔ Consumo de API externa utilizando **Axios**  
✔ Exibição de produtos em formato de **cards**  
✔ **Tela de detalhes do produto** com informações completas  
✔ Navegação entre telas  
✔ **Logout funcional** com limpeza dos dados armazenados

----------

# 📱 Telas do Aplicativo

## 🔐 Tela de Login

Permite ao usuário acessar o aplicativo através de um login simulado com validação de campos.

📷 Print da tela:

![Tela de Login](assets/screenshots/login.png)

----------

## 🛍️ Tela de Listagem de Produtos

Exibe os produtos organizados por categorias masculinas e femininas.

Os produtos são obtidos da API:

https://dummyjson.com/products/category/{categoria}

📷 Print da tela:

![Tela de inicial de listagem](assets/screenshots/produtos.png)

----------

## 📄 Tela de Detalhes do Produto

Ao clicar em um produto, o usuário é direcionado para uma tela que apresenta:

-   Nome do produto
    
-   Imagem
    
-   Descrição
    
-   Preço
    
-   Desconto
    

A API utilizada para obter os detalhes é:

https://dummyjson.com/products/{id}

📷 Print da tela:

![detalhes de produto](assets/screenshots/detalhesProdutos.png)

----------

## ⚙️ Tela de Configurações / Logout

Permite que o usuário saia da conta e retorne para a tela de login, limpando os dados armazenados localmente.

📷 Print da tela:

![Tela de Configurações](assets/screenshots/configuracoes.png)

----------

# ▶️ Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente.

### 1️⃣ Clonar o repositório

git clone https://github.com/vinyciosnavarro07/smart-catalog.git

----------

### 2️⃣ Acessar a pasta do projeto

cd smart-catalog

----------

### 3️⃣ Instalar as dependências

npm install

ou

yarn install

----------

### 4️⃣ Executar o projeto

npx expo start

Depois disso será possível rodar o aplicativo:

-   no **emulador Android**
    
-   no **simulador iOS**
    
-   no **Expo Go no celular**
    
-   ou no **navegador (Web)**
    

----------

# 🎯 Objetivo do Projeto

O objetivo deste projeto é aplicar na prática os conceitos de desenvolvimento mobile com React Native, incluindo:

-   consumo de APIs REST
    
-   navegação entre telas
    
-   organização de componentes
    
-   manipulação de estados
    
-   boas práticas de estruturação de projetos
    

----------

# 👨‍💻 Autor

Desenvolvido por:

**Vincyios Navarro**

Disciplina: **Mobile Development**