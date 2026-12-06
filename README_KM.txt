DOG_MAN GAMING STORE - START HERE
=================================

ឯកសារនេះជាគំរូ Website Front-end សម្រាប់ Robux Top-Up Store។

របៀបបើកមើល
1. Extract ZIP file។
2. បើក index.html ក្នុង browser ដើម្បី preview។
3. កែតម្លៃកញ្ចប់ Robux នៅក្នុង script.js (អថេរ packages)។
4. រូប ABA KHQR របស់អ្នកត្រូវបានដាក់រួចនៅ assets/aba-khqr.jpg។ ប្តូររូបនេះ ប្រសិនបើអ្នកចង់ប្រើ QR ផ្សេង។
5. Upload ឯកសារទាំងអស់ទៅ GitHub repository ហើយបើក Settings > Pages ដើម្បី publish។

សំខាន់ - មុនប្រើប្រាស់ពិត
- តម្លៃ Robux ក្នុង script.js គ្រាន់តែជាតម្លៃគំរូ មិនមែនតម្លៃផ្លូវការទេ។
- កុំទទួលការបង់ប្រាក់រហូតដល់អ្នកដាក់ QR ពិត និងកំណត់លក្ខខណ្ឌលក់ច្បាស់លាស់។
- ការបង្កើត Order និង Track Order ក្នុងកំណែនេះប្រើ localStorage ក្នុង browser តែមួយប៉ុណ្ណោះ។ វាមិនផ្ញើ Order ទៅ Admin ហើយក៏មិនអាចឆែកពីទូរស័ព្ទផ្សេងបានដែរ។
- ការប្រើប្រាស់ពិតត្រូវការការភ្ជាប់ Database/Backend ដូចជា Supabase ឬ Cloudflare Workers និងការកំណត់សិទ្ធិ Admin។
- កុំដាក់ Supabase service_role key, ABA PIN, password ឬ OTP ក្នុង JavaScript ផ្នែក Browser។
- Upload receipt មិនទាន់រក្សាទុក ឬផ្ញើទៅ Admin ទេ ក្នុងកំណែនេះ។
- ABA KHQR automatic verification ត្រូវការការភ្ជាប់សេវាផ្លូវការដែលមាន API។
- សូមប្រើវិធីលក់ Robux ដែលគោរពលក្ខខណ្ឌ Roblox និងច្បាប់ពាក់ព័ន្ធ។

ឯកសារ:
index.html  - ទំព័រមេ
style.css   - រចនាបថ
script.js   - កញ្ចប់ និងការបង្កើត Order demo


មុខងារ Stock (បានបន្ថែម)
- នៅក្នុង script.js កញ្ចប់នីមួយៗមាន stock។
- បើ stock = 0 ប៊ូតុង Buy នឹង Disable ហើយបង្ហាញ OUT OF STOCK។
- បើមានស្តុក អតិថិជនអាចជ្រើសកញ្ចប់បាន។
- កែ stock ជាលេខពិតរបស់អ្នក មុនបើកលក់។
- Stock កំណែនេះជាការកំណត់ក្នុង source code ប៉ុណ្ណោះ មិនទាន់មាន Admin/Database កែស្តុកពីចម្ងាយទេ។
