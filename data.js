/* Rooms are [number, name, type] */
const buildings = {
  6: {name: "Computer Engineering Building", sub: "Computer Engineering", coords: [18.6522, 73.7614],
      dir: "Enter from the Main Gate, walk straight 80 meters past the Parking Area on your left.",
      floors: {
        "Ground Floor": [["6010L", "Computer Lab", "Laboratory"], ["6009L", "Computer Laboratory", "Laboratory"]],
        "First Floor": [["6104L", "Programming Laboratory", "Laboratory"]],
        "Second Floor": [["6201", "Classroom 3", "Classroom"], ["6202", "Electronics Laboratory", "Laboratory"]],
        "Third Floor": [["6301", "Classroom 4", "Classroom"]]}},
  9: {name: "Mechanical Engineering Building", sub: "Mechanical Engineering", coords: [18.6512, 73.7610],
      dir: "Walk straight down the west campus road past Building 6 for about 120 meters.",
      floors: {"Ground Floor": [["001", "Workshop", "Laboratory"]], "First Floor": [["101", "Mechanical Classroom", "Classroom"]]}},
  0: {name: "Architecture Building", sub: "Design & Admin", coords: [18.6525, 73.7623],
      dir: "Turn left immediately after entering the Main Gate; located on the north-east corner.",
      floors: {"Ground Floor": [["001", "Office", "Administration"]], "First Floor": [["101", "Design Studio", "Classroom"]]}},
  1: {name: "New Building", sub: "Academic Block", coords: [18.6519, 73.7624],
      dir: "Located directly south of the Architecture Building along the east walkway.",
      floors: {"Ground Floor": [], "First Floor": []}},
  5: {name: "Building 5", sub: "Academic Block", coords: [18.6515, 73.7618],
      dir: "Located at the center of campus, just east of the Central Library.", floors: {}},
  7: {name: "Building 7", sub: "Academic Block", coords: [18.6510, 73.7621],
      dir: "Walk past the Canteen toward the south-east academic block.", floors: {}},
  8: {name: "Building 8", sub: "Academic Block", coords: [18.6508, 73.7614],
      dir: "Located at the south end of campus beside the Mechanical Engineering Building.", floors: {}}
};

const facilities = {
  "Football Ground": {icon: "⚽", coords: [18.6505, 73.7625], details: "Main outdoor sports ground for football, cricket, and athletics.", dir: "Follow the east pathway all the way to the south-east corner of campus."},
  "Auditorium": {icon: "🎭", coords: [18.6520, 73.7619], details: "Air-conditioned seminar and cultural event auditorium.", dir: "Located in the central plaza between Building 6 and the New Building."},
  "Library": {icon: "📚", coords: [18.6517, 73.7615], details: "Central reading hall, reference books, and digital journal section.", dir: "Walk 100 meters straight from the Main Gate into the center of campus."},
  "Canteen": {icon: "🍽", coords: [18.6513, 73.7623], details: "Student cafeteria serving breakfast, lunch, snacks, and beverages.", dir: "Walk past the Auditorium along the east pathway."},
  "Basketball Court": {icon: "🏀", coords: [18.6509, 73.7626], details: "Outdoor concrete basketball court beside the Football Ground.", dir: "Located just north of the Football Ground on the east side."},
  "Parking Area": {icon: "🅿", coords: [18.6524, 73.7610], details: "Designated student and staff two-wheeler and four-wheeler parking.", dir: "Immediately on your right upon entering through the Main Gate."},
  "Administration": {icon: "🏢", coords: [18.6521, 73.7611], details: "Main administrative office, admissions, scholarship, and student section.", dir: "Ground floor entrance right next to the Main Gate and Parking Area."}
};

const $ = id => document.getElementById(id);
