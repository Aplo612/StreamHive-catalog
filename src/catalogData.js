// src/catalogData.js
const catalog = [
  {
    id: 1,
    title: "Introduccion a Programacion en JavaScript",
    category: "educativo",
    level: "principiante",
    tags: ["javascript", "programacion", "basico"],
    isFeatured: true
  },
  {
    id: 2,
    title: "Curso Express de Node y APIs REST",
    category: "educativo",
    level: "intermedio",
    tags: ["node", "api", "backend"],
    isFeatured: true
  },
  {
    id: 3,
    title: "Documental: Historia del Streaming",
    category: "entretenimiento",
    level: "todos",
    tags: ["documental", "historia"],
    isFeatured: false
  }
];

function getFeatured(limit = 10) {
  return catalog.filter(c => c.isFeatured).slice(0, limit);
}

function searchByTitle(query) {
  const q = query.toLowerCase();
  return catalog.filter(c => c.title.toLowerCase().includes(q));
}

module.exports = {
  catalog,
  getFeatured,
  searchByTitle
};
