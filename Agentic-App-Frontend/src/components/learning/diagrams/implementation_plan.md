# Day 002: Master UI/UX Overhaul for Python Values, Types & Operators

This plan outlines the systematic redesign of the "Day 002" curriculum to match the premium, interactive, and highly visual engineering laboratory aesthetic defined in the Master Design Prompt.

The core philosophy is: **Data moving through a pipeline. Predict -> Run -> Compare.**

## User Review Required
> [!IMPORTANT]
> The prompt calls for roughly 25-30 highly complex, custom interactive React components spanning 9 distinct missions. Building all of these simultaneously is beyond a single execution step.
> 
> **My Proposal:** I will build a central `Day2ComponentRegistry.tsx` (or intercept directly in `Documentation.tsx` and `DynamicDiagramRenderer.tsx`) that conditionally renders these custom laboratory components based on the `activeTask.id`. 
> 
> I will then execute the development iteratively, mission by mission. **Do you approve of proceeding iteratively (starting with Mission 01 and Mission 03, as we already tweaked some of 02)?**

## Open Questions
> [!WARNING]
> 1. **Terminal Component:** The prompt mentions a unified `PYTHON TERMINAL` component for code examples with a "Run in Studio" button. We currently have `PythonTerminalLab.tsx` and the standard `ContentArea` IDE logic. Should I build a new standalone `MiniPythonTerminal` specifically for these inline markdown diagrams, or integrate with the existing right-hand workspace?
> 2. **Inputs:** For tasks that require student input (like the Prediction Labs), should these inputs save their state to the global `useLearningStore` so they persist, or are they ephemeral for the session?

## Proposed Changes

### 1. Component Interception Architecture
Update `Documentation.tsx` to handle the vast amount of custom components elegantly, possibly extracting the interception logic to a cleaner mapping so the file doesn't become 3000 lines of `if/else` statements.

### 2. Mission 01: Reconnect With Day 1
- **Task 01_1 (Mental Model):** Create `<ValueTypeOperationResultBlock />` showing data flow.
- **Task 01_2 (Baseline Prediction):** Create `<BaselinePredictionExperiment />` with amber accent.
- **Task 01_3 (Expression Anatomy):** Create `<ExpressionAnatomyHoverBlock />`.

### 3. Mission 02: Python Type Laboratory (Mostly Complete)
- **Task 02_1:** Video Lesson Card (Create `<VideoLessonCard url="..." />`).
- **Task 02_2:** Four Core Types (Update `<FourCoreTypesBlock />` to include the `22 ≠ "22"` visual).
- **Task 02_3:** Type Inspector Lab (Done).
- **Task 02_4:** Type Detective Lab (Done).

### 4. Mission 03: Arithmetic Operators
- **Task 03_1:** `<ArithmeticToolkit />` (7 operator stations).
- **Task 03_2:** `<PredictCalculatorLab />` (Console vs Prediction).
- **Task 03_3:** `<ModuloVisualizer />` (17 items, groups of 5).
- **Task 03_4:** `<BreakItOperatorInvestigation />`.

### 5. Mission 04: Expressions & Evaluation
- **Task 04_1:** `<AnimatedExpressionTrace />`.
- **Task 04_2:** `<ParenthesesComparison />` (Side-by-side).
- **Task 04_3:** `<PredictExpressionWorkspace />`.
- **Task 04_4:** `<VerticalExecutionTrace />`.

### 6. Mission 05: Comparison Operators & Booleans
- **Task 05_1:** `<ComparisonMachine />` (`=` vs `==` metaphor).
- **Task 05_2:** `<BooleanPredictionLab />`.
- **Task 05_3:** `<BreakItEquality />`.
- **Task 05_4:** `<BooleanDataPipeline />`.

### 7. Mission 06: Type Conversion Laboratory
- **Task 06_1:** `<InputBoundaryVisualizer />`.
- **Task 06_2:** `<PredictConversionLab />` (with deliberate failure).
- **Task 06_3:** `<ConversionFailureTerminal />`.
- **Task 06_4:** `<SafeNumericInputTabs />`.

### 8. Mission 07: Evidence-First Debugging Lab
- **Task 07_1:** `<DiagnoseMismatch />`.
- **Task 07_2:** `<DebuggerWorkspace />`.
- **Task 07_3:** `<FixRetestSplit />`.
- **Task 07_4:** `<CircularDebuggingChecklist />`.

### 9. Mission 08: Core Project (Mini Checkout)
- **Task 08_1:** `<CheckoutTerminal />`.
- **Task 08_2:** `<ProjectTestMatrix />`.
- **Task 08_3:** `<ProjectVisualTrace />`.
- **Task 08_4:** `<DefinitionOfDoneChecklist />`.

### 10. Mission 09: Recall & Mastery
- **Task 09_2:** `<InterviewSimulationLab />`.
- **Task 09_3:** `<MasteryPrediction />`.
- **Task 09_4:** `<MasteryDebugging />`.
- **Task 09_5:** `<AIEngineeringBridge />`.
- **Task 09_6:** `<MasteryGate />`.

## Verification Plan

### Automated Tests
- `npm run lint` and `npm run build` to ensure no syntax errors and strict type adherence.

### Manual Verification
- Render the `day002.json` track in the local dev server.
- Step through each task from `01_1` to `09_6`.
- Verify animations, hover states, input box logic, and responsive layouts.
