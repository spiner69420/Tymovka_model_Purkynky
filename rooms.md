patro = nadzemní podlaží

1. patro budova A --> studovna, ošetřovna, spodní schody, šatny vedle vchodu
1. patro budova B --> vstupní hala, jídelna, strojovna vzduchotehniky, chodba k jídelně, zadní schody, vzduchotechnika, kantýna,  sborovna 1
1. patro budova D --> údržba, D61, D62, D63, D64, D65, D65A, D66, D67, D12, kabinet 9, kabinet 10, sborovna 3, údržba (kabinet)
1. patro budova C --> šatny chodba, šatny (idk ty vedle mystery roomky), vzduchotechnika, mystery room
1. patro budova E --> tělocvična, dílna údržby, kabinet 11, šatna 1, šatna 2, WC

2. patro budova A --> U1, U2, U3, U5, kabinet 205, kabinet 202, výchovná poradkyně, WC
2. patro budova B --> U7, U8, U9, U10, U11, U12, U13, U14, kabinet 231, kabinet 228, kabinet 220, kabinet 225, WC, sklad učebnic, chodba
2. patro budova C --> U24, U26, kabinet 103, WC
2. patro budova D --> U27, U28, U29, U30, U31, U32, U33, U34, U35, U36, U37, U38, U38B, kabinet 107, kabinet 108
2. patro budova E --> posilovna, nářaďovna + sklad lyží, kabinet ???, pingpong

3. patro budova A --> ředitelna, sekretariát, zasedací místnost, WC, kanceláře xxx
3. patro budova B --> sborovna 2, U15, U16, U17, U18, U19, U20, U21, U22, U23, U25. správce budov, kabinet 318, kabinet 319, kabinet 329, kabinet 321, kabinet 325, WC, chodba

4. patro budova A --> U39, U40, U41, kabinet 403, kabinet 411, technici (Čížkovo doupě), WC
4. patro budova B --> U42, U43, U44, U45, U46, U47, U48, U49, kabinet 417, kabinet 420, kabinet 422, kabinet 426, kabinet 428, kabinet 430, kabinet 432, WC, chodba, skleník

5. patro budova A --> U52, U53, U54, U55, kabinet 508, kabinet 513, WC, chodba, krček
5. patro budova B --> aula, U50, U51, U56, U57, U58, U59, U60, kabinet 553, technická místnost, WC, chodba

const ROOMS_BY_FLOORS = {
    0: ["D12", "D61", "D62", "D63", "D64", "D65", "D65A", "D66", "D67", "kabinet 9", "kabinet 10", "kabinet 11", "WC", "chodba k jídelně", "dílna údržby", "jídelna", "kantýna", "mystery room", "ošetřovna", "sborovna 1", "sborovna 3", "spodní schody", "strojovna vzduchotechniky", "studovna", "szduchotechnika", "šatna 1", "šatna 2", "šatny (idk ty vedle mystery roomky)", "šatny chodba", "šatny vedle vchodu", "tělocvična", "údržba", "údržba (kabinet)", "vstupní hala", "vzduchotechnika", "zadní schody"],
    1: ["U1", "U2", "U3", "U5", "U7", "U8", "U9", "U10", "U11", "U12", "U13", "U14", "U24", "U26", "U27", "U28", "U29", "U30", "U31", "U32", "U33", "U34", "U35", "U36", "U37", "U38", "U38B", "kabinet 103", "kabinet 107", "kabinet 108", "kabinet 202", "kabinet 205", "kabinet 220", "kabinet 225", "kabinet 228", "kabinet 231", "WC", "WC", "WC", "chodba", "nářaďovna + sklad lyží", "pingpong", "posilovna", "sklad učebnic", "výchovná poradkyně"],
    2: ["U15", "U16", "U17", "U18", "U19", "U20", "U21", "U22", "U23", "U25", "kabinet 318", "kabinet 319", "kabinet 321", "kabinet 325", "kabinet 329", "WC", "WC", "chodba", "kanceláře xxx", "ředitelna", "sborovna 2", "sekretariát", "správce budov", "zasedací místnost"],
    3: ["U39", "U40", "U41", "U42", "U43", "U44", "U45", "U46", "U47", "U48", "U49", "kabinet 403", "kabinet 411", "kabinet 417", "kabinet 420", "kabinet 422", "kabinet 426", "kabinet 428", "kabinet 430", "kabinet 432", "WC", "WC", "chodba", "skleník", "technici (Čížkovo doupě)"],
    4: ["U50", "U51", "U52", "U53", "U54", "U55", "U56", "U57", "U58", "U59", "U60", "kabinet 508", "kabinet 513", "kabinet 553", "WC", "WC", "aula", "chodba", "krček", "technická místnost"]
};

const ROOMS_BY_FLOORS = {
    0: ["studovna", "ošetřovn61a", "spodní schody", "šatny vedle vchodu", "vstupní hala", "jídelna", "strojovna vzduchotechniky", "chodba k jídelně", "zadní schody", "vzduchotechnika", "kantýna", "sborovna 1", "údržba", "D61", "D62", "D63", "D64", "D65", "D65A", "D66", "D67", "D12", "kabinet 9", "kabinet 10", "sborovna 3", "údržba (kabinet)", "šatny chodba", "šatny (idk ty vedle mystery roomky)", "vzduchotechnika", "mystery room", "tělocvična", "dílna údržby", "kabinet 11", "šatna 1", "šatna 2", "WC"],
    1: ["U1", "U2", "U3", "U5", "kabinet 205", "kabinet 202", "výchovná poradkyně", "WC", "U7", "U8", "U9", "U10", "U11", "U12", "U13", "U14", "kabinet 231", "kabinet 228", "kabinet 220", "kabinet 225", "WC", "sklad učebnic", "chodba", "U24", "U26", "kabinet 103", "WC", "U27", "U28", "U29", "U30", "U31", "U32", "U33", "U34", "U35", "U36", "U37", "U38", "U38B", "kabinet 107", "kabinet 108", "posilovna", "nářaďovna + sklad lyží", "kabinet ???", "pingpong"],
    2: ["ředitelna", "sekretariát", "zasedací místnost", "WC", "kanceláře xxx", "sborovna 2", "U15", "U16", "U17", "U18", "U19", "U20", "U21", "U22", "U23", "U25", "správce budov", "kabinet 318", "kabinet 319", "kabinet 329", "kabinet 321", "kabinet 325", "WC", "chodba"],
    3: ["U39", "U40", "U41", "kabinet 403", "kabinet 411", "technici (Čížkovo doupě)", "WC", "U42", "U43", "U44", "U45", "U46", "U47", "U48", "U49", "kabinet 417", "kabinet 420", "kabinet 422", "kabinet 426", "kabinet 428", "kabinet 430", "kabinet 432", "WC", "chodba", "skleník"],
    4: ["U52", "U53", "U54", "U55", "kabinet 508", "kabinet 513", "WC", "chodba", "krček", "aula", "U50", "U51", "U56", "U57", "U58", "U59", "U60", "kabinet 553", "technická místnost", "WC", "chodba"]
};

1. Budova:
    5. patro bílý drát index k místnostem:
        0-2 chodba
        3-9 U60
        10-14 U58
        15-17 U56
        19-21 U51
        22-25 U50
        26 sklad u Auly
        27-29 kabinet 553
        30-36 chodba

    5. patro žlutý drát indexk místnostem:
        0-2 záchody zadní schody
        3-8 U59
        9-13 U57
        14-33 chodba
        34-37 kabinet 513
        38-43 U52
        45-53 U54
        54-60 U55
        61-68 záchody U55
        69-73 U53
        74-75 kabinet 508
        80-82 hlavní schody
        85-90 chodba

    4. patro:
        1-3 schody
        4-14 hala
        15-19 U43
        21 kabinet 417
        22-27 U45
        28-32 U47
        33-34 kabinet 420
        35-41 U49
        42-43 kabinet 422
        44-55 schody zadní
        56-59 záchody zadní
        60-61 kabinet 426
        62-66 U48
        67-68 kabinet 428
        69-74 U46
        75-76 kabinet 430
        77-81 U44
        82-83 kabinet 432
        84-89 U42
        90-94 skleník
        95-98 technici (Čížkovo doupě)
        99-102 kabinet 403
        103-113 U40
        114-120 U41
        121-126 záchody
        127-130 U39
        131-133 kabinet 411

    3. patro:
        0 random ahh kancl
        1-2 random ahh kancl
        3-4 random ahh kancl
        5-7 random ahh kancl
        8 random ahh kancl
        9-13 random ahh kancl
        14-16 ředitelna
        17 random ahh kancl
        18-19 random ahh kancl
        20-27 random ahh kancl
        28-29 random ahh kancl
        30-32 random ahh kancl
        34 random ahh kancl
        35-38 random ahh kancl
        39-45 chodba
        46 správce budov
        47-52 U16
        53-57 U18
        59 kabinet 329
        60-65 U20
        66-70 U22
        72 kabinet 325
        74-76 záchody
        77-85 chodba
        86-88 schody
        89-90 U25
        92 kabinet 321
        93-96 U23
        97-100 U21
        101-102 kabinet 319
        103 kabinet 318
        105-107 U19
        108-111 U17
        112-114 U15
        114-116 sborovna II.
        126-131 chodba

    2. patro:
        1-5 U7
        6-10 U9
        12-14 U11
        15-18 kabinet 220
        19-22 U13
        23-25 schody
        26-34 chodba
        35-38 záchody
        39 kabinet 225
        41-45 U14
        46-51 U12
        52 kabinet 228
        54-56 U10
        58-61 U8
        62-63 kabinet 231
        64-68 U6
        70-74 chodba
        75-78 kabinet 202
        79-81 výchovná poradnkyně
        83-85 U2
        87-92 kabinet 205
        93-100 U1
        101-106 záchody
        107-111 U3
        112-114 U5
        119-121 schody
        122-127 knihovna

    1. patro:
        1-2 strojovna vzduchotechniky
        3-7 sborovna I.
        8-22 jídelna
        23-24 schody
        25-30 chodba    
        31-33 vzduchotechnika
        34-41 kantýna
        42-60 chodba k jídelně
        61-64 idk ta roomka kde je vchod
        65-67 vchod
        68-73 idk ta roomka kde je vchod
        74-82 skříňky u studovny
        83-103 studovna
        104-114 skříňky u studovny
        115-117 schody
        117-122 chodba

2. Budova:
    2.patro:
        0-2 U28
        3-4 kabinet 107
        5-6 kabinet 108
        7-9 U29
        11-14 U31
        15-18 U33
        20-23 U35
        24-27 U37
        29-35 U38B
        41-48 U38A
        50-53 U36
        54-57 U34
        59-62 U32
        63-67 U30
        75-78 U27
        79-81 nářaďovna a sklad lyží
        83 kabinet 12
        85-87 záchody
        88-98 posilovna/tělocvična

    1.patro:
        0-1 šatny
        2-6 umývárny
        7-10 šatny
        11-12 záchody
        13-14 kabinet 11
        15 unikový východ
        16-17 dílna údržby
        18-21 úpravna vody
        34 kabinet 9
        35-36 kabinet 10
        37-38 kabinet údržby
        39-43 D12
        44-48 D67
        50-54 údržba
        60-63 údržba
        64-67 D66
        68-70 D65A
        72-74 D65
        75-78 D64
        79-81 D63
        82-85 D62
        86-88 D61
        90 únikový východ
        91-92 sborovna III.
        93-96 random roomka
        97-114 tělocvična

Krček:
    2.patro:
    1.patro:

Bílý drát 5. patro: index 0–36 → 37 LED
Žlutý drát 5. patro: 0–90 → 91 LED
4. patro: 1–133 → 134 LED
3. patro: 0–131 → 132 LED
2. patro : 1–127 → 128 LED
1. patro: 1–122 → 123 LED

2. patro (budova 2): 0–98 → 99 LED
1. patro (budova 2): 0–114 → 115 LED