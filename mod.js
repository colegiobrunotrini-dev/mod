// Definimos el nuevo elemento
elements.lava_de_hielo = {
    color: "#77ccff", // Un color azul claro
    behavior: behaviors.LIQUID, // Se comporta como un líquido
    category: "liquids", // Aparece en la pestaña de líquidos
    viscosity: 100000,
    reactions: {
        "water": { "elem1": "ice", "elem2": "ice" }, // Si toca agua, ambos se vuelven hielo
    },
};
