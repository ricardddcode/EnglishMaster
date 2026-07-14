// Catálogo mínimo de temas por nivel.
// Nota: añade más temas aquí si lo necesitas.

export const grammarCatalog = {
  basic: {
    levelLabel: 'Básico (A1-A2)',
    themes: [
      {
        key: 'present-simple',
        title: 'Present Simple (Presente simple)',
        level: 'A1-A2',
        explanation: 'Se usa para hablar de rutinas, hechos generales y horarios. También se utiliza con expresiones de frecuencia.'
      },
      {
        key: 'present-continuous',
        title: 'Present Continuous (Presente continuo)',
        level: 'A1-A2',
        explanation: 'Se usa para acciones que están ocurriendo ahora y planes/acciones cercanas en el tiempo.'
      }
    ]
  },
  intermediate: {
    levelLabel: 'Intermedio (B1-B2)',
    themes: [
      {
        key: 'past-simple',
        title: 'Past Simple (Pasado simple)',
        level: 'B1-B2',
        explanation: 'Se usa para acciones terminadas en el pasado con un tiempo definido.'
      },
      {
        key: 'present-perfect',
        title: 'Present Perfect (Presente perfecto)',
        level: 'B1-B2',
        explanation: 'Se usa para experiencias y situaciones relacionadas con el presente, o acciones pasadas sin un tiempo específico.'
      }
    ]
  },
  advanced: {
    levelLabel: 'Avanzado (C1-C2)',
    themes: [
      {
        key: 'passive-voice',
        title: 'Voz Pasiva (Passive Voice)',
        level: 'C1-C2',
        explanation: 'Se usa cuando el foco está en la acción o en el resultado más que en el agente.'
      },
      {
        key: 'reported-speech',
        title: 'Reported Speech (Estilo indirecto)',
        level: 'C1-C2',
        explanation: 'Sirve para reportar lo que alguien dijo, cambiando tiempos verbales, pronombres y adverbios según corresponda.'
      }
    ]
  }
}

