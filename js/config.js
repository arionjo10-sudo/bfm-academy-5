/* Shared records settings. Leave empty to run the Academy on one device only.
   Fill in after following SETUP-SHARED-RECORDS.md (the values come from your Firebase project). */
window.BFM_CONFIG={
  apiKey:'apiKey: "AIzaSyDKKLCl1NtSSbiwVT4vGoGI3b1lhzVYxdw",',
  databaseURL:'databaseURL: "https://bfm-academy-e88c6-default-rtdb.firebaseio.com",',
  directorEmail:'director.bfmacademy@gmail.com',
  studentAccounts:true,   /* true = students sign up and log in with email + password. false = no accounts, device-only. */
  googleClientId:'109906450220-8f4jiss54nudrpkm4qbav5t3q2ubs4hl.apps.googleusercontent.com',      /* optional: the Web client ID from Firebase > Authentication > Google. Shows "Continue with Google". */
  /* Classes and tracks hidden from students and guests until the director changes it in Staff > What students see.
     Ids: 'V' New Believers, 'N' New Members, 'B' Water Baptism, 'D' Discipleship, '1' Track 1, '2' Track 2, '3' Track 3, 'A' Track A, 'T' Teacher Certification, 'M' every ministry manual and packet.
     Once the director saves a choice in Staff > What students see, that choice wins over this line. */
  hiddenTracks:['1','2','3','A','T','M']
};

window.BFM_CONFIG={
   apiKey:'apiKey: "AIzaSyDKKLCl1NtSSbiwVT4vGoGI3b1lhzVYxdw",',
   databaseURL:'databaseURL: "https://bfm-academy-e88c6-default-rtdb.firebaseio.com",',
   directorEmail:'director.bfmacademy@gmail.com',
   studentAccounts:true ,   /* true = students sign up and log in with email + password. false = no accounts, device-only. */
   googleClientId:'109906450220-8f4jiss54nudrpkm4qbav5t3q2ubs4hl.apps.googleusercontent.com'       /* optional: the Web client ID from Firebase > Authentication > Google. Shows "Continue with Google". */
 };

