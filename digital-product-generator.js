```javascript
class DigitalProductGenerator {
    constructor(config = {}) {
        this.config = {
            templatePath: './templates',
            outputPath: './generated-products',
            aiModel: 'jarviss-content-generator',
            ...config
        }
    }

    async generateFitnessPlan(options) {
        const {
            fitnessLevel,
            goals,
            duration = 30,
            customization = {}
        } = options

        // Generazione piano allenamento con logica AI
        const workoutPlan = await this._generateAIWorkoutPlan({
            fitnessLevel,
            goals,
            duration
        })

        // Rendering PDF 
        const pdfDocument = await this._renderPDF(workoutPlan, customization)

        return {
            document: pdfDocument,
            metadata: {
                generatedAt: new Date(),
                planType: goals,
                difficulty: fitnessLevel
            }
        }
    }

    async _generateAIWorkoutPlan(params) {
        // Logica di generazione piano con chiamata a modello AI
        return {} // Implementazione dettagliata
    }

    async _renderPDF(planData, customOptions) {
        // Rendering PDF con libreria come PDFKit
        return {} // Implementazione dettagliata
    }
}

export default DigitalProductGenerator
```