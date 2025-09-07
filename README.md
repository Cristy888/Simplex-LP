# Optimizare Transport - Programare Liniară

O aplicație web pentru rezolvarea problemelor de transport folosind programare liniară. Aplicația permite introducerea datelor problemei (oferta, cererea, costurile) și găsește soluția optimă pentru minimizarea costului total de transport.

## Caracteristici

- 🚛 **Interfață intuitivă** pentru introducerea datelor problemei
- 📊 **Vizualizare clară** a rezultatelor și soluțiilor optime
- ⚡ **Algoritm JavaScript** pentru programare liniară (metoda simplex)
- 📱 **Design responsive** care funcționează pe toate dispozitivele
- 💾 **Export rezultate** în format JSON
- ☁️ **Deployment pe Vercel** fără configurații complexe

## Tehnologii

- **Frontend**: Next.js 14, React 18, JavaScript
- **Styling**: CSS3 cu design modern și responsive
- **Algoritm**: Implementare JavaScript a metodei simplex pentru programare liniară
- **Deployment**: Vercel

## Instalare și Rulare Locală

1. **Clonează repository-ul**:
   ```bash
   git clone <repository-url>
   cd transport-optimization
   ```

2. **Instalează dependențele**:
   ```bash
   npm install
   ```

3. **Rulează aplicația în modul development**:
   ```bash
   npm run dev
   ```

4. **Deschide browser-ul** la `http://localhost:3000`

## Cum să folosești aplicația

### 1. Introducerea Datelor

- **Oferta (Surse)**: Introduceți cantitatea disponibilă la fiecare sursă
- **Cererea (Destinații)**: Introduceți cantitatea necesară la fiecare destinație
- **Matricea de Costuri**: Introduceți costul transportului de la fiecare sursă la fiecare destinație

### 2. Rezolvarea Problemei

- Apăsați butonul **"Rezolvă Problema"**
- Aplicația va calcula automat soluția optimă
- Rezultatele vor fi afișate în panoul din dreapta

### 3. Interpretarea Rezultatelor

- **Costul total minim**: Costul optim pentru transport
- **Planul de transport**: Cantitatea care trebuie transportată de la fiecare sursă la fiecare destinație
- **Informații suplimentare**: Statutul problemei (echilibrată/nu), totaluri, etc.

## Algoritm de Programare Liniară

Aplicația folosește metoda simplex pentru rezolvarea problemei de transport:

1. **Echilibrarea problemei**: Dacă oferta totală ≠ cererea totală, se adaugă surse/destinații fictive
2. **Formularea problemei**: Transformarea în problemă de programare liniară standard
3. **Metoda simplex**: Găsirea soluției optime prin iterații
4. **Interpretarea rezultatului**: Afișarea planului de transport optim

## Deployment pe Vercel

Aplicația este optimizată pentru deployment pe Vercel:

1. **Conectează repository-ul** la Vercel
2. **Configurează automat** - Vercel va detecta automat că este o aplicație Next.js
3. **Deploy** - Aplicația va fi disponibilă imediat

### Configurații Vercel

- **Framework**: Next.js (detectat automat)
- **Build Command**: `npm run build`
- **Output Directory**: `.next` (automat)
- **Install Command**: `npm install`

## Structura Proiectului

```
├── pages/
│   ├── api/
│   │   └── solve.js          # API endpoint pentru rezolvarea problemei
│   ├── _app.js               # Configurația aplicației Next.js
│   └── index.js              # Pagina principală cu interfața
├── lib/
│   └── transportSolver.js   # Implementarea algoritmului de programare liniară
├── styles/
│   └── globals.css           # Stilurile globale
├── python/                   # (Opțional) Implementarea Python originală
├── package.json              # Dependențele Node.js
├── next.config.js           # Configurația Next.js
├── vercel.json              # Configurația Vercel
└── README.md                # Acest fișier
```

## Exemple de Probleme

### Exemplu Simplu
- **Surse**: [10, 15, 20]
- **Destinații**: [12, 18, 15]
- **Costuri**: [[2,3,1], [4,2,3], [1,4,2]]

### Exemplu Complex
- **Surse**: [50, 60, 40, 30]
- **Destinații**: [35, 45, 25, 30, 20]
- **Costuri**: Matricea 4x5 cu costuri variate

## Limitări și Considerații

- **Dimensiunea problemei**: Pentru probleme foarte mari (>20x20), performanța poate fi afectată
- **Precizia**: Algoritmul folosește precizie de 6 zecimale
- **Browser compatibility**: Funcționează în toate browserele moderne

## Contribuții

Contribuțiile sunt binevenite! Pentru a contribui:

1. Fork repository-ul
2. Creează o ramură pentru feature-ul tău
3. Commit modificările
4. Push la ramura ta
5. Deschide un Pull Request

## Licență

Acest proiect este licențiat sub MIT License.

## Contact

Pentru întrebări sau sugestii, deschide un issue în repository.
