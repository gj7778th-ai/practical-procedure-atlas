export const REVISION_TOPICS = [
  { id: "wounds", label: "Wound management" },
  { id: "ecg", label: "ECG interpretation" },
  { id: "spirometry", label: "Spirometry interpretation" },
  { id: "audiometry", label: "Audiometry & impedance" },
] as const;
export type RevisionTopic = (typeof REVISION_TOPICS)[number]["id"];
export type QuestionFormat = "mcq" | "emq";
export interface RevisionOption { id: string; text: string; explanation: string }
export interface RevisionQuestion {
  id: string; topic: RevisionTopic; format: QuestionFormat; stem: string;
  options: RevisionOption[]; answer: string; rationale: string; chapter: string;
  group?: string;
}
function options(rows: [string, string][]): RevisionOption[] {
  return rows.map(([text, explanation], i) => ({ id: String.fromCharCode(65 + i), text, explanation }));
}
const closure = options([
  ["Tissue adhesive", "Surface adhesive suits clean, dry, superficial wounds whose edges appose without tension. Do not put glue inside the wound."],
  ["Layered sutured closure", "Deep wounds or wounds under tension may need dermal support and skin sutures after assessment and preparation."],
  ["Adhesive skin strips", "Strips support superficial, low-tension wounds but are unreliable on wet or hairy skin."],
  ["Hair apposition", "Selected linear scalp wounds can be closed using opposing hair bundles fixed with adhesive after bleeding is controlled."],
  ["Defer closure and arrange further assessment", "Do not simply close a wound with suspected tendon, nerve, vessel or joint injury; assess and escalate first."],
]);
const rhythms = options([
  ["Atrial fibrillation", "An irregularly irregular ventricular rhythm without consistent discrete P waves supports atrial fibrillation."],
  ["First-degree AV block", "A prolonged PR interval with every P wave conducted defines first-degree AV block."],
  ["Mobitz I AV block", "Progressive PR lengthening before a non-conducted P wave is the classic Wenckebach pattern."],
  ["Complete heart block", "Independent atrial and ventricular activity indicates AV dissociation and may represent complete heart block."],
  ["Sinus tachycardia", "Sinus tachycardia has consistent sinus P waves before each QRS and a rate above 100/min in adults."],
]);
const spirometry = options([
  ["Obstructive ventilatory pattern", "A technically valid FEV1/FVC below its lower limit of normal supports airflow obstruction; interpret clinically."],
  ["Possible restriction; measure lung volumes", "Low FVC with a preserved ratio suggests possible restriction, but a low total lung capacity is needed to confirm it."],
  ["Fixed upper-airway obstruction pattern", "Flattening of both inspiratory and expiratory limbs raises concern for fixed upper-airway obstruction."],
  ["Variable extrathoracic obstruction pattern", "Predominant inspiratory flattening may indicate variable extrathoracic obstruction."],
  ["Repeat technically inadequate spirometry", "Cough in the first second, leakage or a poor start can invalidate measurements; quality comes before diagnosis."],
]);
const hearing = options([
  ["Conductive hearing loss", "Raised air thresholds with relatively preserved bone thresholds produce an air-bone gap."],
  ["Sensorineural hearing loss", "Elevated air and bone thresholds without a significant gap support sensorineural hearing loss."],
  ["Type A tympanogram", "A peak near normal middle-ear pressure with normal compliance is a type A tracing."],
  ["Type B tympanogram", "A flat tracing is type B. Interpret canal volume, otoscopy and probe seal before attributing it to effusion or perforation."],
  ["Type C tympanogram", "A peak at substantially negative pressure is type C and suggests negative middle-ear pressure."],
]);
const woundChapter = "companion-001-wound-closure-sutures-glue-strips-staples-hair-apposition";
const ecgChapter = "atlas-diagnostic-atlas-ecg-and-spirometry";
const spiroChapter = "atlas-diagnostic-office-spirometry-bronchodilator-reversibility-testing";
const audioChapter = "atlas-diagnostic-atlas-neurology-audiology-hands-and-feet";
export const REVISION_QUESTIONS: RevisionQuestion[] = [
  { id: "wound-glue", topic: "wounds", format: "mcq", stem: "A clean, superficial forehead laceration has dry edges that meet without tension. Tissue adhesive is chosen. Where should the adhesive be applied?", options: options([
    ["On the skin surface over the apposed edges", "Apply adhesive externally while holding the edges together, protecting nearby eyes."],
    ["Deep in the wound to fill the gap", "Glue inside a wound can interfere with healing; it is not a substitute for a deep closure."],
    ["Over actively bleeding edges", "Control bleeding and dry the skin first; blood prevents reliable adhesion."],
    ["On separated edges without apposition", "The edges must be held together; adhesive is not used to bridge a gaping wound."],
  ]), answer: "A", rationale: "Glue belongs on the external skin surface, not between the wound edges. Confirm that the wound is suitable and protect the eyes.", chapter: woundChapter },
  { id: "wound-neuro", topic: "wounds", format: "mcq", stem: "A patient has a glass laceration across a finger and cannot actively flex it. What is the best next step before routine closure?", options: options([
    ["Glue the wound and review in a week", "A tidy skin closure does not address possible tendon injury."],
    ["Document tendon and neurovascular findings and arrange appropriate specialist assessment", "Loss of active flexion raises concern for tendon injury; record baseline findings and escalate."],
    ["Assume pain explains the deficit and staple the wound", "Do not dismiss a functional deficit without assessment; staples are not the answer to tendon injury."],
    ["Give antibiotics instead of examining function", "Antibiotics do not diagnose or repair structural injury."],
  ]), answer: "B", rationale: "Examine and document function before anaesthesia where possible. Suspected tendon injury or a retained foreign body requires further assessment rather than routine closure alone.", chapter: woundChapter },
  { id: "ecg-af", topic: "ecg", format: "mcq", stem: "An ECG shows an irregularly irregular narrow-complex rhythm at 118/min with no consistent discrete P waves. Which rhythm is most likely?", options: rhythms, answer: "A", rationale: "The combination of irregularly irregular RR intervals and absent consistent P waves supports atrial fibrillation. Assess symptoms and stability as well as the tracing.", chapter: ecgChapter },
  { id: "ecg-placement", topic: "ecg", format: "mcq", stem: "You are recording a standard 12-lead ECG. Which position is correct for V1?", options: options([
    ["Fourth intercostal space at the right sternal border", "This is the standard V1 landmark."],
    ["Fourth intercostal space at the left sternal border", "This is V2, not V1."],
    ["Fifth intercostal space at the left midclavicular line", "This is V4, not V1."],
    ["Left midaxillary line level with V4", "This is V6, not V1."],
  ]), answer: "A", rationale: "Identify the intercostal spaces anatomically. Incorrectly high V1/V2 placement can distort interpretation.", chapter: "atlas-lead-electrocardiography-ecg-recording" },
  { id: "spiro-restriction", topic: "spirometry", format: "mcq", stem: "Good-quality spirometry shows FVC below the lower limit of normal and FEV1/FVC above the lower limit of normal. Which conclusion is justified?", options: spirometry, answer: "B", rationale: "This suggests possible restriction but does not prove it. Confirm with total lung capacity; poor effort and other causes can also reduce FVC.", chapter: spiroChapter },
  { id: "spiro-quality", topic: "spirometry", format: "mcq", stem: "During a forced expiration, the patient coughs in the first second and loses the mouthpiece seal. What should happen before interpreting FEV1?", options: options([
    ["Use the value because the machine printed it", "A printed result is not proof of an acceptable manoeuvre."],
    ["Diagnose COPD from the low value", "A diagnosis cannot be based on an invalid measurement or FEV1 alone."],
    ["Coach and repeat the manoeuvre, checking acceptability and repeatability", "Address the cough or leak and obtain technically acceptable measurements before interpretation."],
    ["Replace FEV1 with peak flow and declare normal spirometry", "Peak flow does not substitute for a valid FEV1 and FVC assessment."],
  ]), answer: "C", rationale: "Check test quality first. First-second cough affects FEV1, and a leak can distort volumes and flow.", chapter: spiroChapter },
  { id: "audio-gap", topic: "audiometry", format: "mcq", stem: "Pure-tone testing shows air-conduction thresholds around 45 dB HL and bone-conduction thresholds around 10 dB HL at the same tested frequencies. What pattern does this suggest?", options: hearing, answer: "A", rationale: "The sizeable air-bone gap with relatively preserved bone thresholds supports conductive loss. Confirm technique, masking where needed and otoscopic findings.", chapter: audioChapter },
  { id: "audio-flat", topic: "audiometry", format: "mcq", stem: "A tympanogram is flat. Which additional information is particularly important before attributing the result to middle-ear effusion?", options: options([
    ["Only the patient's age", "Age provides context but does not distinguish all causes of a flat tracing."],
    ["Ear-canal volume, otoscopy and adequacy of the probe seal", "These help distinguish effusion, perforation or a patent tube, and technical problems."],
    ["The height of the patient's pulse", "Pulse height does not classify a tympanogram."],
    ["Whether the tracing was printed in colour", "Display colour has no diagnostic significance."],
  ]), answer: "B", rationale: "Type B is a pattern, not a stand-alone diagnosis. Interpret canal volume and the ear examination, and check measurement quality.", chapter: audioChapter },
  { id: "wound-emq-scalp", topic: "wounds", format: "emq", group: "Choosing a wound closure approach", stem: "A short linear superficial scalp laceration has controlled bleeding, no deeper injury and sufficiently long hair on both sides. The patient prefers a technique without suture removal. Choose the most suitable listed method.", options: closure, answer: "D", rationale: "Hair apposition is an option for selected scalp wounds when adequate hair, controlled bleeding and low tension allow it. Deep wounds needing layered repair are not suitable.", chapter: woundChapter },
  { id: "wound-emq-deep", topic: "wounds", format: "emq", group: "Choosing a wound closure approach", stem: "An adequately assessed and cleaned deep linear trunk wound has no structural injury but gapes under tension. Choose the most suitable listed closure approach.", options: closure, answer: "B", rationale: "Deep support may reduce skin tension before suturing. Glue or strips alone do not provide the required deep repair.", chapter: woundChapter },
  { id: "ecg-emq-wenckebach", topic: "ecg", format: "emq", group: "Recognising rhythm patterns", stem: "Successive conducted beats show progressively longer PR intervals, then a P wave is not followed by a QRS. The sequence repeats. Choose the most likely pattern.", options: rhythms, answer: "C", rationale: "Progressive PR prolongation before a dropped QRS is the classic Mobitz I pattern. Clinical management depends on symptoms, setting and associated findings.", chapter: ecgChapter },
  { id: "ecg-emq-first", topic: "ecg", format: "emq", group: "Recognising rhythm patterns", stem: "The rhythm is regular at 72/min. Every sinus P wave is followed by a QRS, and the PR interval is consistently 240 ms. Choose the most likely pattern.", options: rhythms, answer: "B", rationale: "PR longer than 200 ms with all P waves conducted is first-degree AV block, not a second-degree block with dropped beats.", chapter: ecgChapter },
  { id: "spiro-emq-obstruction", topic: "spirometry", format: "emq", group: "Interpreting ventilatory patterns", stem: "Acceptable, repeatable spirometry shows FEV1/FVC below its age-appropriate lower limit of normal and a concave expiratory limb. Choose the best pattern description.", options: spirometry, answer: "A", rationale: "A low ratio supports obstruction. Spirometry alone does not identify the cause or distinguish asthma from COPD without clinical assessment and appropriate further testing.", chapter: spiroChapter },
  { id: "spiro-emq-fixed", topic: "spirometry", format: "emq", group: "Interpreting ventilatory patterns", stem: "Repeated technically satisfactory flow-volume loops show plateaus on both the inspiratory and expiratory limbs. Choose the pattern that requires consideration.", options: spirometry, answer: "C", rationale: "Flattening of both limbs raises concern for fixed upper-airway obstruction. Correlate with symptoms and arrange appropriate further assessment rather than labelling this as routine asthma.", chapter: ecgChapter },
  { id: "audio-emq-sensorineural", topic: "audiometry", format: "emq", group: "Hearing and impedance patterns", stem: "Air- and bone-conduction thresholds are similarly elevated, with no significant air-bone gap. Choose the most likely hearing pattern.", options: hearing, answer: "B", rationale: "Similar elevation of air and bone thresholds supports sensorineural loss. This pattern alone does not establish the cause; onset and asymmetry affect urgency and referral.", chapter: audioChapter },
  { id: "audio-emq-negative", topic: "audiometry", format: "emq", group: "Hearing and impedance patterns", stem: "A technically valid tympanogram has a clear peak shifted substantially towards negative middle-ear pressure. Choose the curve type.", options: hearing, answer: "E", rationale: "A negatively shifted peak is type C, suggesting negative middle-ear pressure, commonly associated with Eustachian tube dysfunction. Interpret alongside otoscopy and symptoms.", chapter: "atlas-diagnostic-pneumatic-otoscopy-tympanometry" },
];
export function filterQuestions(topic: string, format: string): RevisionQuestion[] {
  return REVISION_QUESTIONS.filter(q => (!topic || q.topic === topic) && (!format || q.format === format));
}
export function scoreAnswers(questions: RevisionQuestion[], answers: Record<string, string>): number {
  return questions.reduce((score, q) => score + (answers[q.id] === q.answer ? 1 : 0), 0);
}
