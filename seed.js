import { createAdhan } from "@firebasegen/default-connector";
import { dataConnect } from "./src/firebase.js";

const seedDatabase = async () => {
  const defaultAdhans = [
      {
          title: "Makkah Adhan",
          reciterName: "Sheikh Ali Ahmed Mulla",
          location: "Makkah, Saudi Arabia",
          maqam: "Rast",
          audioUrl: "https://raw.githubusercontent.com/abodehq/Athan-MP3/master/Sounds/Athan%20Makkah.mp3"
      },
      {
          title: "Mishary Alafasy Call",
          reciterName: "Mishary Rashid Alafasy",
          location: "Kuwait Grand Mosque",
          maqam: "Hijaz",
          audioUrl: "https://raw.githubusercontent.com/abodehq/Athan-MP3/master/Sounds/Athan%20Mishary%20Alafasi.mp3"
      },
      {
          title: "Top 5 Beautiful Azan",
          reciterName: "Youtube Compilation",
          location: "Global",
          maqam: "Nahawand",
          audioUrl: "https://youtu.be/NKBrpg5UR7E"
      },
      {
          title: "Beautiful Azaan",
          reciterName: "Qari Abdul Basit",
          location: "Egypt",
          maqam: "Bayati",
          audioUrl: "https://youtu.be/WVLSfmZcsp0"
      },
      {
          title: "Adzan Mekkah",
          reciterName: "Abdul Aziz Zahrani",
          location: "Makkah",
          maqam: "Rast",
          audioUrl: "https://youtu.be/wtxFD8VYGg0"
      },
      {
          title: "Beautiful Adhan",
          reciterName: "Mufti Menk",
          location: "Various",
          maqam: "Kurd",
          audioUrl: "https://youtu.be/eRqwFHzJrGc"
      },
      {
          title: "Most Beautiful Azan",
          reciterName: "Emotional Style",
          location: "Global",
          maqam: "Saba",
          audioUrl: "https://youtu.be/OodG69EppXU"
      },
      {
          title: "Heart Touching Adhan",
          reciterName: "Emotional Style",
          location: "Global",
          maqam: "Sika",
          audioUrl: "https://youtu.be/IYww573mn9U"
      }
  ];

  try {
      console.log("Seeding database...");
      for (const adhan of defaultAdhans) {
          await createAdhan(dataConnect, {
              title: adhan.title,
              reciterName: adhan.reciterName,
              location: adhan.location,
              audioUrl: adhan.audioUrl,
              fileName: "seeded",
              contentType: adhan.audioUrl.includes('youtu') ? "video/youtube" : "audio/mpeg",
              maqam: adhan.maqam
          });
      }
      console.log("Database seeded successfully!");
      process.exit(0);
  } catch (e) {
      console.error("Error seeding database:", e);
      process.exit(1);
  }
};

seedDatabase();
