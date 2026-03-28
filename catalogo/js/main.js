import { categories } from './data.js';
import { createCarousel } from './components/Carousel.js';

// Aguarda o carregamento completo do DOM antes de manipular elementos
document.addEventListener('DOMContentLoaded', () => {
    const defaultProfileImage = '../assets/perfil-2.jpg'; // imagem padrão disponível no projeto
    const nomePerfil = localStorage.getItem('perfilAtivoNome') || 'Meu perfil'; // recupera nome do perfil salvo ou usa texto padrão
    const imagemPerfil = localStorage.getItem('perfilAtivoImagem') || defaultProfileImage; // recupera imagem ou usa avatar genérico

    const kidsLink = document.querySelector('.kids-link'); // localiza o link de perfil na barra superior
    const profileIcon = document.querySelector('.profile-icon'); // localiza o ícone do perfil na barra superior

    function resolveImagePath(path) {
        if (!path) return defaultProfileImage; // garante imagem válida
        if (/^(https?:|data:|\/|\.\.|\.)/.test(path)) {
            return path; // já é um caminho absoluto ou relativo válido
        }
        return `../${path}`; // ajusta caminho relativo vindo do index para o catálogo
    }

    if (kidsLink) {
        kidsLink.textContent = nomePerfil; // atualiza o texto com o perfil ativo
    }

    if (profileIcon) {
        profileIcon.src = resolveImagePath(imagemPerfil); // atualiza a imagem do perfil ativo com caminho correto
    }

    const container = document.getElementById('main-content'); // elemento onde os carrosséis serão adicionados
    if (container) {
        categories.forEach(category => {
            const carousel = createCarousel(category); // cria um carrossel para cada categoria
            container.appendChild(carousel); // adiciona o carrossel ao main
        });
    }
});
