/* Prompt à copier dans une IA pour générer un paquet au bon format. */
import {EXAMPLE} from "./example.js";
const pick=f=>EXAMPLE.cards.find(c=>c.fr===f);
const FORMAT_TXT='{"title":"Titre du paquet","subtitle":"Sous-titre court (optionnel)","cards":[{"fr":"texte en français","en":"traduction anglaise","category":"thème (optionnel)","note":"remarque courte (optionnel)"}]}';
const RULES=["\"title\", et pour chaque carte \"fr\" et \"en\", sont obligatoires (texte non vide). \"subtitle\", \"category\" et \"note\" sont optionnels : omets la clé entière si tu n'as rien à mettre (pas de valeur vide ni null).",
"\"fr\" est le recto de la carte (français) et \"en\" est le verso (anglais). Le verso sert aussi de réponse que l'utilisateur peut taper au clavier : écris-le court, sans phrase d'explication.",
"Si plusieurs traductions sont acceptées, sépare-les par \" / \" ou \", \" (une seule suffit pour valider). Pour une partie facultative, utilise des parenthèses, par exemple \"(un)biased\".",
"Pour du vocabulaire : verbes à l'infinitif avec \"to\" (to hack), noms avec leur article (a hacker), comme dans l'exemple.",
"\"note\" sert aux rappels de grammaire courts, par exemple \"+ GN / V-ING\" ou \"indénombrable\".",
"Utilise exactement ces noms de clés, en minuscules : title, subtitle, cards, fr, en, category, note. N'ajoute aucune autre clé.",
"Pas de doublons : une seule notion par carte."];
const JSON_RULES=["Écris tout le JSON sur UNE SEULE LIGNE (JSON minifié) : aucun retour à la ligne, aucune indentation, ni dans la structure ni à l'intérieur des textes.",
"Toutes les clés et toutes les valeurs sont entre guillemets droits doubles (\"). N'utilise jamais de guillemets typographiques (“ ” « ») ni d'apostrophes simples pour délimiter une clé ou une valeur.",
"À l'intérieur d'un texte, n'écris pas de guillemet double : remplace-le par des guillemets français « » ou par une apostrophe. Les apostrophes (l'école, don't) s'écrivent normalement, sans échappement.",
"Pas de virgule après le dernier élément d'une liste ou d'un objet, une virgule entre chaque carte, et chaque { et [ bien refermé.",
"Pas de commentaires, pas de points de suspension « ... » à la place de cartes, pas de tabulation ni de barre oblique inverse (\\) dans les textes.",
"Termine toujours le JSON en entier, jusqu'au ]} final. Si la réponse risque d'être trop longue, fais moins de cartes plutôt que de couper le JSON."];
const EXAMPLE_OUT=JSON.stringify({title:"Vocabulaire d'exemple",subtitle:"Français au recto · anglais au verso",cards:[pick("pirater"),pick("au lieu de"),pick("un lanceur d'alerte")]});
export function buildPrompt(n,content){
 const num=(r,i)=>(i+1)+". "+r;
 return "Tu es un assistant qui crée des flashcards pour une application web. Ta réponse sera collée telle quelle dans un parseur JSON strict (JSON.parse) : la moindre erreur de syntaxe fait échouer l'import.\n\n"+
 "Réponds avec UNIQUEMENT un objet JSON valide, écrit sur une seule ligne : pas de texte avant ou après, pas de balises de code markdown (```), pas d'explication.\n\n"+
 "FORMAT EXACT (sur une seule ligne) :\n"+FORMAT_TXT+"\n\nRÈGLES DE CONTENU :\n"+RULES.map(num).join("\n")+
 "\n\nRÈGLES DE SYNTAXE JSON (très importantes) :\n"+JSON_RULES.map(num).join("\n")+
 "\n\nEXEMPLE DE SORTIE (exactement ce style, sur une seule ligne) :\n"+EXAMPLE_OUT+
 "\n\nAvant de répondre, vérifie mentalement que ton JSON est valide et complet.\n\n"+
 "CONTENU À TRANSFORMER EN FLASHCARDS (nombre de cartes souhaité : "+(n||"...")+") :\n"+(content||"[COLLE ICI TON COURS, TA LISTE DE VOCABULAIRE OU TON THÈME]")+
 "\n\nRAPPEL : réponds uniquement avec le JSON, sur une seule ligne, commençant par { et finissant par }."}
