# Simulador de Cronograma de Supervisores

Este proyecto es una herramienta interactiva para generar y visualizar turnos de trabajo para supervisores de perforación. El objetivo principal es garantizar la continuidad operativa cumpliendo reglas estrictas de cobertura bajo regímenes variables (14x7, 21x7, etc.).

## 📌 Problema a Resolver

El desafío consiste en coordinar a 3 supervisores (S1, S2, S3) para asegurar que la operación nunca se detenga, respetando ciclos de subida, inducción, trabajo y descanso.

### Reglas de Negocio Implementadas

El algoritmo sigue 5 principios fundamentales que no pueden romperse:

1.  **Cobertura Exacta:** Una vez que el equipo está completo, **siempre** debe haber exactamente 2 supervisores perforando.
2.  **Límite Máximo:** **Nunca** pueden estar los 3 supervisores perforando al mismo tiempo.
3.  **Límite Mínimo:** **Nunca** puede haber solo 1 supervisor perforando (evita fatiga o falta de supervisión).
4.  **S1 es Fijo:** El Supervisor 1 es el "Maestro". Su ciclo (Días de Trabajo + Días de Descanso) se cumple matemáticamente sin alteraciones.
5.  **Flexibilidad de S2/S3:** Los supervisores 2 y 3 actúan como comodines inteligentes. Ajustan sus días de bajada (extienden turno) o subida (anticipan llegada) para cubrir los huecos exactos que deja S1.

---

## 🛠️ Estructura del Proyecto

El código está organizado para separar claramente la lógica de negocio de la interfaz de usuario.

```bash
/
├── app/
│   ├── components/      # Piezas de la UI (Formulario, Tablas, Leyendas)
│   ├── core/           # Lógica pura del algoritmo
│   │   ├── scheduler.ts    # Motor principal de decisiones (Lookahead)
│   │   └── s1.ts           # Generador del ciclo maestro (S1)
│   ├── utils/          # Tipos, validadores y constantes
│   └── page.tsx        # Vista principal
├── test/
│   ├── casuisticas/    # Tests de escenarios reales (14x7, 21x7, etc.)
│   └── helper.ts       # Utilidades para testing
└── ...config files
```

### Tecnologías

*   **Frontend:** Next.js 15 (React 19) + Tailwind CSS 4.
*   **Lógica:** TypeScript estricto.
*   **Testing:** Vitest (para validación de reglas).

---

## 🚀 Cómo Ejecutar

### 1. Iniciar la aplicación
Para ver la interfaz visual y probar diferentes configuraciones:

```bash
npm run dev
```
Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### 2. Correr las pruebas
Para verificar que el algoritmo cumple las 5 reglas en diferentes escenarios (14x7, 21x7, 10x5, 14x6):

```bash
npm test
```
Esto ejecutará la suite de pruebas automatizadas ubicada en la carpeta `test/`.

---

## 🧠 Lógica del Algoritmo (Resumen)

El sistema no usa una plantilla estática. Utiliza una **simulación día a día** con capacidad de predicción:

1.  **Lookahead (Mirada al futuro):** Cada día, el algoritmo revisa qué pasará en los próximos días (según el tiempo de inducción).
2.  **Detección de Huecos:** Si S1 va a bajar pronto, el sistema calcula cuándo debe subir S2 o S3 para que, sumando sus días de inducción, estén listos ("P") exactamente el día que S1 se va.
3.  **Resolución de Conflictos:** Si por coincidencia de ciclos los 3 estarían trabajando, el sistema fuerza la bajada de uno para mantener la regla de "Máximo 2".