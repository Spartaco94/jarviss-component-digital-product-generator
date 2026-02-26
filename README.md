# Digital Product Generator

## Descrizione
Componente Jarviss per generazione automatica di prodotti digitali con focus su piani fitness.

## Utilizzo

```javascript
const generator = new DigitalProductGenerator()

const fitnessPlan = await generator.generateFitnessPlan({
    fitnessLevel: 'intermedio',
    goals: ['definizione', 'massa muscolare'],
    duration: 30
})
```

## Configurazioni
- `templatePath`: Percorso template personalizzati
- `outputPath`: Cartella generazione prodotti
- `aiModel`: Modello AI per generazione contenuti

## Metodi
- `generateFitnessPlan()`: Genera piano allenamento personalizzato
- `_generateAIWorkoutPlan()`: Logica generazione piano 
- `_renderPDF()`: Rendering documento

## Requisiti
- Node.js 14+
- Librerie: PDFKit, Jarviss AI SDK