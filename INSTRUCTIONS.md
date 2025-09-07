# 🚛 Instrucțiuni Rapide - Optimizare Transport

## Ce face această aplicație?

Această aplicație rezolvă **problemele de transport** - situații în care trebuie să transporti produse de la mai multe depozite către mai multe magazine cu **costul total minim**.

## 📋 Exemplu concret:

**Situația:** Ai 3 depozite și 3 magazine
- **Depozit A:** 10 tone de marfă disponibile
- **Depozit B:** 15 tone de marfă disponibile  
- **Depozit C:** 20 tone de marfă disponibile

- **Magazin X:** are nevoie de 12 tone
- **Magazin Y:** are nevoie de 18 tone
- **Magazin Z:** are nevoie de 15 tone

**Costurile de transport variază:**
- De la Depozit A la Magazin X: 2 lei/tonă
- De la Depozit A la Magazin Y: 3 lei/tonă
- De la Depozit A la Magazin Z: 1 lei/tonă
- Și așa mai departe...

**Scopul:** Găsește cea mai ieftină modalitate de a transporta toate produsele.

## 🎯 Cum să folosești aplicația:

### Pasul 1: Introducerea Ofertei (Surse)
- În secțiunea **"📦 Oferta (Surse)"**
- Introduceți cantitatea disponibilă la fiecare depozit
- Exemplu: S1: 10, S2: 15, S3: 20

### Pasul 2: Introducerea Cererii (Destinații)  
- În secțiunea **"🎯 Cererea (Destinații)"**
- Introduceți cantitatea necesară la fiecare magazin
- Exemplu: D1: 12, D2: 18, D3: 15

### Pasul 3: Completarea Matricei de Costuri
- În secțiunea **"💰 Matricea de Costuri"**
- Introduceți costul transportului de la fiecare sursă la fiecare destinație
- Exemplu: S1→D1: 2, S1→D2: 3, S1→D3: 1

### Pasul 4: Rezolvarea Problemei
- Apăsați butonul **"🚀 Rezolvă Problema"**
- Aplicația va calcula automat soluția optimă

## 📊 Interpretarea Rezultatelor:

### Costul Total Minim
- Suma totală a costurilor pentru transportul optim

### Planul de Transport
- Tabelul arată câte unități să transporti de la fiecare sursă la fiecare destinație
- Valorile evidențiate în verde sunt soluțiile optime

### Informații Suplimentare
- **Problema echilibrată:** Da/Nu (dacă oferta totală = cererea totală)
- **Total ofertă:** Suma tuturor surselor
- **Total cerere:** Suma tuturor destinațiilor

## 💡 Sfaturi pentru utilizare:

1. **Începeți cu exemple simple** (2-3 surse, 2-3 destinații)
2. **Folosiți numere întregi** pentru simplitate
3. **Verificați că suma ofertei ≈ suma cererii** pentru rezultate mai clare
4. **Exportați rezultatele** pentru analiză ulterioară

## ❓ Probleme frecvente:

**Q: Ce se întâmplă dacă oferta ≠ cererea?**
A: Aplicația adaugă automat surse/destinații fictive pentru echilibrare.

**Q: Pot să adaug mai multe surse/destinații?**
A: Da, folosiți butoanele "+ Sursă" și "+ Destinație".

**Q: Ce înseamnă valorile din tabelul de soluții?**
A: Cantitatea care trebuie transportată de la sursa respectivă la destinația respectivă.

## 🚀 Gata să începeți?

1. Deschideți aplicația în browser
2. Urmați pașii de mai sus
3. Experimentați cu diferite valori
4. Analizați rezultatele!

---

*Aplicația folosește algoritmi avansați de programare liniară pentru a găsi soluția optimă în câteva secunde.*
