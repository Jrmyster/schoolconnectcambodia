// A subject-specific accessory for the original school robot.
function companion(i){
 const cream='#fff4cf',ink='#142657',gold='#ffcd5b',sea='#62f5e4',blue='#0c657d'
 const glasses=box(27,29,46,13,'#63def633',6)+stroke('M27 30H73M50 30V41',gold,2)
 const halo=stroke('M30 47A25 25 0 1 1 70 47',cream,3)
 const tablet=box(55,53,33,20,blue,3)+box(57,55,29,16,'#102341')
 const helm=fill('M30 24Q31 4 50 4T70 24Z',gold)+box(26,23,49,4,'#ffac3d')+box(47,4,6,18,'#fff09c',3)
 const kits=[
 stroke('M13 34L22 14L31 34ZM17 26H26',sea)+tablet+stroke('M62 66L69 59L75 65L82 57',gold),
 glasses+fill('M72 46H81V54L89 67Q91 72 86 72H65Q61 70 65 65L73 54Z',cream)+fill('M70 60H82L87 69H65Z',blue),
 stroke('M66 68L78 56',gold,5)+round(81,51,11,'#113663')+round(81,51,9,sea)+stroke('M77 47L80 50L77 54L84 56',ink,1.3),
 helm+tablet+stroke('M61 68L64 60H79L82 68M65 60V68M77 60V68',cream),
 tablet+stroke('M66 59L61 63L66 67M77 59L82 63L77 67M73 58L70 68',sea),
 box(36,10,28,15,cream,4)+box(48,11,4,12,'#ce3954')+box(44,15,12,4,'#ce3954')+stroke('M35 48Q46 69 55 49',blue,2),
 stroke('M65 70L85 48',cream,4)+stroke('M78 44L90 55',ink,5),
 halo+round(84,60,9,gold)+stroke('M73 67Q65 61 85 56T95 56L83 62Z',sea),
 tablet+stroke('M60 60H79M60 64H70',cream),
 box(25,31,22,13,'#23568c88',6)+box(52,31,22,13,'#23568c88',6)+stroke('M28 32H72',gold,2),
 fill('M28 24L35 10L64 10L72 24Z','#bb7a41')+box(21,21,58,6,'#edbe75',3)+box(36,16,28,5,ink),
 tablet+round(65,60,3,sea)+round(77,60,3,gold)+stroke('M61 68Q65 62 69 68M73 68Q77 62 81 68',cream),
 round(74,61,13,cream)+round(68,58,3,'#f66')+round(76,54,3,blue)+round(81,61,3,gold),
 fill('M17 24L50 3L83 24Q51 30 17 24','#edbe69')+stroke('M28 20L71 20M36 15H63M44 10H56','#956030',1),
 helm,halo+tablet+stroke('M60 68L68 58L72 63L80 58L84 68',sea)]
 return '<span class="sdCompanion" aria-hidden="true"><svg viewBox="0 0 100 80"><image href="/scc-study/art/khmey.webp" width="100" height="80"/>'+kits[i]+'</svg></span>'
}
const tips=[
 ['Change one number. What stays equal?','ប្ដូរលេខមួយ។ តើអ្វីនៅស្មើគ្នា?'],
 ['Predict the result before changing a variable.','ទាយលទ្ធផលមុនប្ដូរអថេរ។'],
 ['Trace how two parts work together.','តាមដានផ្នែកពីរដែលធ្វើការជាមួយគ្នា។'],
 ['Which part carries the load?','តើផ្នែកណាទ្រទម្ងន់?'],
 ['Follow the data from input to output.','តាមដានទិន្នន័យពីចូលដល់ចេញ។'],
 ['How does structure help this part do its job?','តើរចនាសម្ព័ន្ធជួយដល់មុខងារយ៉ាងដូចម្ដេច?'],
 ['What changes over a thousand years?','តើអ្វីនឹងផ្លាស់ប្ដូរក្នុងមួយពាន់ឆ្នាំ?'],
 ['Try describing the same motion from Earth.','សាកពណ៌នាចលនានេះពីផែនដី។'],
 ['Explain the idea in your own words.','ពន្យល់គំនិតនេះដោយប្រើពាក្យរបស់អ្នក។'],
 ['Find an example that tests the claim.','រកឧទាហរណ៍ដើម្បីសាកល្បងអំណះអំណាង។'],
 ['What evidence could we still see today?','តើមានភស្តុតាងអ្វីដែលយើងឃើញសព្វថ្ងៃ?'],
 ['Whose perspective is missing?','តើខ្វះទស្សនៈរបស់អ្នកណា?'],
 ['Look for a repeated pattern.','ស្វែងរកលំនាំដដែលៗ។'],
 ['What would change in the rainy season?','តើអ្វីនឹងផ្លាស់ប្ដូរនៅរដូវវស្សា?'],
 ['When could you use this at home?','តើអ្នកអាចប្រើវានៅផ្ទះពេលណា?'],
 ['Which part of this idea can we test now?','តើផ្នែកណានៃគំនិតនេះដែលយើងអាចសាកល្បងឥឡូវនេះ?']
]
