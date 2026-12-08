import type { Locale } from "@/i18n/messages";

type Translation = Record<Locale, string>;

const words = (en: string, ro: string): Translation => ({ en, ro });

export const portfolio = {
  title: words("Our work", "Portofoliu"),
  headline: [words("It started", "Am început"), words("with steel.", "cu oțelul.")],
  intro: words(
    "Our first halls took us from a CAD drawing to a building site. Today you’ll find us at the press brake, developing custom backgauges.",
    "Cu primele hale am trecut de la desenul CAD la montajul pe șantier. Astăzi ne găsești la abkant, unde dezvoltăm opritoare la comandă.",
  ),
  contents: words("Follow RED’s story", "Urmărește povestea RED"),
  hallLink: words("Follow the story", "Urmărește povestea"),
  hallTitle: words("Our first steel halls", "Primele noastre hale"),
  hallLead: words(
    "Before a column went up on site, we had to know how the frame would carry its loads. Structural calculations informed the design. In CAD, we worked out where the beams met, how the plates bolted together and where the door would fit. Then we saw those details come together at full scale.",
    "Înainte să ridicăm primul stâlp, trebuia să știm cum preia structura încărcările. Am pornit de la calculul de rezistență. În CAD am stabilit cum se întâlnesc grinzile, cum se prind plăcile cu șuruburi și cât loc lăsăm pentru ușă. La montaj am văzut cum se potrivesc piesele la scară reală.",
  ),
  frameCaption: words("Steel hall · Frame erection", "Hală metalică · Montajul structurii"),
  frameAlt: words(
    "The erected steel columns and roof frame of the hall before the cladding goes on.",
    "Stâlpii și grinzile halei montate pe șantier, înainte de închiderea structurii.",
  ),
  claddingTitle: words("Roof and door in place", "Acoperișul și ușa montate"),
  claddingCaption: words(
    "The front bay with its sectional door installed and the adjacent bay still open.",
    "Traveea din față, cu ușa secțională montată, lângă zona care a rămas deschisă.",
  ),
  modelTitle: words("Frame layout", "Structura de rezistență"),
  modelCaption: words("CAD view of the roof frame and the front door opening.", "Vedere CAD a structurii acoperișului și a golului pentru ușa din fațadă."),
  jointTitle: words("Roof connection", "Îmbinarea din acoperiș"),
  jointCaption: words("Bolted end plates join two sections of the roof beam.", "Plăcile de capăt îmbinate cu șuruburi leagă două tronsoane ale grinzii."),
  enlarge: words("Enlarge", "Mărește"),
  close: words("Close", "Închide"),
  rackTitle: words("Press-brake tool rack", "Rastel pentru scule de abkant"),
  rackLead: words(
    "After the halls, we turned to the equipment in the workshop. Our press-brake punches and dies needed a place of their own. We designed a rack around their shapes, with slotted shelves held between four uprights.",
    "După hale, ne-am îndreptat atenția spre echipamentele din atelier. Poansoanele și matrițele de abkant aveau nevoie de un loc al lor. Am proiectat rastelul după forma sculelor, cu rafturi decupate prinse între patru montanți.",
  ),
  rackDetail: words("Folded shelf corner", "Colțul îndoit al raftului"),
  rackDetailAlt: words("CAD detail of the folded shelf with a square opening in its corner tab.", "Detaliu CAD al raftului îndoit, cu un decupaj pătrat în urechea din colț."),
  rackProduct: words("Download the free rack files", "Descarcă gratuit fișierele rastelului"),
  toolingTitle: words("Making the tools themselves", "Am început să facem și sculele"),
  toolingLead: words(
    "Next we began making our own punches and dies. In the first drawing, follow the orange strip from flat sheet to a curved channel. The second tool forms a narrower folded profile.",
    "Apoi am început să facem propriile poansoane și matrițe. În primul desen poți urmări banda portocalie de la tabla plană până la profilul curbat. A doua sculă formează un profil îndoit mai îngust.",
  ),
  formingTitle: words("Forming a curved channel", "Formarea unui profil curbat"),
  formingAlt: words("Two CAD positions of a custom tool with flat sheet and a formed U-shaped channel.", "Două poziții ale sculei în CAD, cu tabla plană și profilul curbat în formă de U."),
  profileTitle: words("A tool for a folded profile", "O sculă pentru un profil îndoit"),
  profileAlt: words("Side view of the upper and lower tools with the orange folded profile between them.", "Vedere laterală a poansonului și matriței, cu profilul portocaliu între ele."),
  gaugeTitle: words("Now, custom backgauges", "Astăzi, opritoare la comandă"),
  gaugeLead: words(
    "The tool gives the bend its shape. The backgauge sets its position. That’s what we’re developing now. Behind the tooling, the sheet meets the gauge fingers. We’re working out their shape and how they fit inside the press.",
    "Scula dă forma îndoiturii. Opritorul poziționează tabla pentru fiecare îndoitură. La el lucrăm acum. În spatele sculelor, tabla se sprijină pe degetele opritorului. Proiectăm forma lor și modul în care se montează în presă.",
  ),
  gaugeWide: words("Backgauge inside the press", "Opritorul montat în modelul presei"),
  gaugeWideAlt: words("CAD assembly of the press brake with two backgauge fingers behind the tooling.", "Ansamblu CAD al presei, cu două degete de oprire în spatele sculelor."),
  gaugeDetail: words("The sheet stop, up close", "Detaliul opritorului de tablă"),
  gaugeDetailAlt: words("Close-up in CAD of the backgauge finger where the edge of the sheet registers.", "Detaliu CAD al degetului de oprire pe care se așază muchia tablei."),
  archiveTitle: words("Side projects", "Alte proiecte"),
  archiveIntro: words(
    "Along the way we’ve also made room for a go-kart body, a portable grill and a few other ideas of our own.",
    "Pe parcurs am făcut loc și altor idei de-ale noastre, de la caroseria unui kart la un grătar portabil.",
  ),
  sketchesTitle: words("Design examples", "Exemple de proiectare"),
  sketchesIntro: words(
    "Three illustrated studies explore the clearance of a lid, the bends in a bracket and the travel of a hinge.",
    "Trei studii ilustrate urmăresc spațiul necesar unui capac, îndoiturile unui suport și mișcarea unei balamale.",
  ),
  drawingView: words("Drawing view", "Vederea desenelor"),
  assembled: words("Assembled", "Ansamblu"),
  detail: words("Detail view", "Detaliu"),
  contactTitle: words("What are you working on?", "La ce proiect lucrezi?"),
  contactIntro: words(
    "Send a photo, drawing or CAD file and tell us what the part needs to do.",
    "Trimite o fotografie, un desen sau un fișier CAD și spune-ne ce trebuie să facă piesa.",
  ),
  contactLink: words("Discuss a project", "Discută un proiect"),
};

export const archiveProjects = [
  {
    id: "go-kart", width: 937, height: 644,
    title: words("Go-kart body", "Caroserie de kart"),
    status: words("Body design", "Caroserie"),
    description: words("Low side panels and wraparound ends give the kart its outline. This view shows the body on its own.", "Panourile laterale joase și extremitățile curbate dau forma kartului. Aici se vede caroseria separat."),
    alt: words("Purple and black CAD model of a go-kart body with its side panels and wraparound ends.", "Model CAD mov și negru al unei caroserii de kart, cu panouri laterale și extremități curbate."),
    background: "#ffffff",
  },
  {
    id: "button", width: 590, height: 353,
    title: words("Reverse-engineered button", "Buton reconstituit"),
    status: words("Reverse engineering", "Inginerie inversă"),
    description: words(
      "The original part provided the reference for this model. Seen from underneath, the button reveals its stiffening ribs and the two lugs that form the pivot.",
      "Piesa originală a servit drept reper pentru model. Vederea de dedesubt arată nervurile de rigidizare și cele două urechi ale articulației.",
    ),
    alt: words("Underside of the button showing its ribs and pivot lugs.", "Partea inferioară a butonului, cu nervurile și urechile articulației."),
    background: "#e8ecf5",
  },
  {
    id: "tool-holder", width: 804, height: 704,
    title: words("Wall-mounted tool holder", "Suport de perete pentru scule"),
    status: words("Sheet metal", "Tablă îndoită"),
    description: words(
      "Tabs bent out of a single plate form a set of hooks and stops. A second pair of folds near the top stands clear of the mounting face.",
      "Dintr-o singură placă se îndoaie urechi care formează cârlige și opritoare. În partea de sus, cele două prinderi îndoite ies în relief față de placă.",
    ),
    alt: words("Sheet-metal plate with bent tabs, hooks and cutouts.", "Placă din tablă cu decupaje, cârlige și urechi îndoite."),
    background: "#ffffff",
  },
  {
    id: "grill", width: 962, height: 666,
    title: words("Portable grill", "Grătar portabil"),
    status: words("Product design", "Design de produs"),
    description: words(
      "Six side panels surround the perforated grate. The cutouts in the taller sides double as handholds.",
      "Șase panouri laterale înconjoară placa perforată a grătarului. Decupajele din pereții mai înalți servesc drept mânere.",
    ),
    alt: words("Hexagonal portable grill model with a perforated yellow grate and cutout handles.", "Model de grătar hexagonal cu o placă galbenă perforată și mânere decupate."),
    background: "#323232",
  },
  {
    id: "wine-cellar", width: 1300, height: 1000,
    title: words("Modular steel wine cellar", "Cramă modulară din oțel"),
    status: words("Open design study", "Studiu în dezvoltare"),
    description: words(
      "A steel module forms the starting point for the cellar. The render shows its folded shell with the slatted door open.",
      "Crama pornește de la un modul din oțel. Randarea arată carcasa îndoită și ușa cu lamele în poziție deschisă.",
    ),
    alt: words("A steel cabinet module with its slatted front door open.", "Modul din oțel cu ușa frontală cu lamele deschisă."),
    background: "#c5c5c5",
  },
] as const;

export const journeyStops = [
  { id: "steel-hall", icon: "hall", nav: words("Steel halls", "Hale metalice"), stage: words("Where we started", "Începuturile") },
  { id: "tool-rack", icon: "rack", nav: words("Tool rack", "Rastel"), stage: words("Inside the workshop", "În atelier") },
  { id: "custom-tooling", icon: "tooling", nav: words("Tooling", "Scule"), stage: words("At the press brake", "La abkant") },
  { id: "backgauges", icon: "gauge", nav: words("Backgauges", "Opritoare"), stage: words("In development today", "În dezvoltare acum") },
] as const;
