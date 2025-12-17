/*
1- Entities
Each musician that is recorded at Musicana has an ID number,a name, an address (street, city) and a 
phone number. 
Musician :[
    MusicianID (PK)
    Name
    Street
    City
    Phone
]
Each instrument that is used in songs recorded at Musicana has a unique name and a musical key (e.g., 
C, B-flat, E-flat). 

Instrument : [
    InstrumentName (PK)
    MusicalKey
]

Each album that is recorded at the Musicana label has a unique title, a copyright date, and an album 
identifier.

Album :[
    AlbumID (PK)
    Title (Unique)
    CopyrightDate
    ProducerID (FK → Musician)
]

 Each song recorded at Musicana has a unique title and an author. 

Song : [
    SongTitle (PK)
    Author
    AlbumID (FK → Album) 
]


// relations
o Each musician may play several instruments, and a given instrument may be played by several 
musicians. 
        Musician ↔ Instrument
        Many-to-Many
        موسيقي يعزف أكثر من آلة، والآلة يعزفها أكثر من موسيقي.

o Each album has a number of songs on it, but no song may appear on more than one album. 

        Musician_Instrument
        MusicianID (FK)
        InstrumentName (FK)
        PK (MusicianID, InstrumentName)

o Each song is performed by one or more musicians, and a musician may perform a number of songs. 

        Album ↔ Song
        One-to-Many
        الألبوم يحتوي عدة أغانٍ، والأغنية تنتمي لألبوم واحد فقط
        AlbumID (FK → Album) 

o Each album has exactly one musician who acts as its producer. 

        Musician — Song
        Many-to-Many
        الأغنية يؤديها أكثر من موسيقي
        الموسيقي يؤدي عدة أغاني
        Musician_Song

        MusicianID (FK)
        SongTitle (FK)
        PK: (MusicianID, SongTitle)


 A producer may produce several albums. 
*/
