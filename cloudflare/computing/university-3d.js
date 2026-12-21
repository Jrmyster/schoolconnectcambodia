// An orthographic classroom camera. Points are [x, y, z], with z up.
// No network fetches, textures, GPU context or additional math library required.
const studio=(()=>{
 const {sin,cos,PI,exp,abs,sqrt,min,max,pow,log,atan2}=Math,T=2*PI
 const mint='#41f6ce',gold='#ffca56',pink='#ff6299',ice='#79daff',lilac='#ad8bff',blue='#468bfd',peach='#ff9356',lime='#c6f66c',white='#f2fcff',grid='#5884af'
 const colors=[mint,ice,lilac,pink,gold,peach,lime,blue]
 const mix=(a,b,t)=>a+(b-a)*t,lerp=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
 const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),loop=(n,f)=>{for(let j=0;j<n;j++)f(j)}
 const clamp=(x,a=0,b=1)=>max(a,min(b,x)),rgb=(c,d=1)=>'rgb('+[1,3,5].map(i=>Math.floor(clamp(parseInt(c.slice(i,i+2),16)*d,0,255))).join(',')+')'
 const rim=(r,a,z=0)=>[r*cos(a),r*sin(a),z],O=[0,0,0]
 const fix=x=>String(+x.toFixed(4)).replace('-','−')
 const tips={"implicit-differentiation":["Turn the gold tangent. Where does it stand upright?","បង្វិលបន្ទាត់ប៉ះពណ៌មាស។ តើវាឈរត្រង់នៅណា?"],"chain-rule":["Follow x through the inner function and then the square.","តាម x ឆ្លងអនុគមន៍ខាងក្នុង រួចលើកជាការេ។"],"product-quotient":["Two strips change the product. The tiny gold corner is second order.","បន្ទះពីរប្ដូរផលគុណ។ ជ្រុងមាសតូចមានលំដាប់ទីពីរ។"],"inverse-functions":["Swap coordinates. The two curves reflect across y = x in plan view.","ប្ដូរកូអរដោនេ។ មើលពីលើឃើញខ្សែកោងឆ្លុះគ្នាធៀបនឹង y = x។"],"related-rates":["The gold rim is the extra area swept out by the radius.","គែមមាសជាផ្ទៃបន្ថែមពេលកាំកើន។"],"linear-approximation":["The mint tangent predicts x². The gold strip magnifies the error h².","បន្ទាត់ប៉ះពណ៌បៃតងប៉ាន់ស្មាន x²។ ផ្ទៃពណ៌មាសពង្រីកលម្អៀង h²។"],"mean-value-theorem":["Find the mint tangent parallel to the gold chord.","រកបន្ទាត់ប៉ះបៃតងដែលស្របនឹងអង្កត់ធ្នូមាស។"],"optimization":["Keep the fence length fixed. Compare the garden with the pink square.","រក្សាប្រវែងរបងថេរ។ ប្រៀបធៀបសួននឹងការ៉េពណ៌ផ្កាឈូក។"],"newtons-method":["Follow the tangent to the level x² = 2 for the next guess.","តាមបន្ទាត់ប៉ះដល់កម្រិត x² = 2 ដើម្បីរកតម្លៃស្មានបន្ទាប់។"],"lhopital":["As x approaches zero, the gold secant approaches the tangent.","ពេល x ខិតទៅសូន្យ បន្ទាត់កាត់ពណ៌មាសខិតទៅបន្ទាត់ប៉ះ។"],"logarithmic-differentiation":["Trace x ln x. Its slope gives the relative rate of change of y.","តាមខ្សែកោង x ln x។ ជម្រាលរបស់វាផ្ដល់អត្រាប្រែប្រួលធៀបនៃ y។"],"fundamental-theorem":["Watch the right edge sweep from 0 to n² under the flow curve.","មើលគែមស្ដាំរត់ពី 0 ទៅ n² ក្រោមខ្សែកោងលំហូរ។"],"integration-by-parts":["Separate the two complementary areas inside the rectangle.","ញែកផ្ទៃទាំងពីរក្នុងចតុកោណកែង។"],"partial-fractions":["Add the positive and negative terms to recover the gold curve.","បូកតួវិជ្ជមាន និងអវិជ្ជមាន ដើម្បីបានខ្សែកោងមាស។"],"improper-integrals":["Extend the cutoff. How much area remains in the tail?","ពង្រីកព្រំដែន។ តើផ្ទៃនៅកន្ទុយសល់ប៉ុន្មាន?"],"solids-of-revolution":["Each disk has radius x. Follow one cross section through the cone.","ថាសនីមួយមានកាំ x។ តាមមើលផ្នែកកាត់ក្នុងកោណ។"],"parametric-curves":["Compare two coordinate changes with the diagonal journey.","ប្រៀបធៀបបម្រែបម្រួលកូអរដោនេទាំងពីរនឹងចម្ងាយអង្កត់ទ្រូង។"],"polar-coordinates":["Sweep the radius through a quarter turn to build the sector.","បង្វិលកាំមួយភាគបួនជុំដើម្បីបង្កើតចម្រៀករង្វង់។"],"taylor-series":["Near nx = 0, compare the quadratic in gold with the exponential in mint.","ជិត nx = 0 ប្រៀបធៀបប៉ូលីណូមមាសនឹងអិចស្ប៉ូណង់ស្យែលបៃតង។"],"convergence-tests":["Move x/n through 1. The columns show the first twelve terms.","ប្ដូរ x/n ឱ្យឆ្លងកាត់ 1។ សសរបង្ហាញ ១២ តួដំបូង។"],"numerical-integration":["Add trapezoids. Watch the excess above the curve shrink.","បន្ថែមចតុកោណព្នាយ។ មើលផ្ទៃលើសថយចុះ។"],"directional-derivatives":["The white track cuts the hill in direction (3/5, 4/5).","ខ្សែសកាត់ភ្នំតាមទិស (3/5, 4/5)។"],"lagrange-multipliers":["Where is the lowest point along the gold constraint?","ត្រង់ណាជាចំណុចទាបបំផុតតាមខ្សែលក្ខខណ្ឌមាស?"],"multiple-integrals":["Each strip has length x. Add the strips to approximate the triangle.","បន្ទះនីមួយមានប្រវែង x។ បូកបន្ទះដើម្បីប៉ាន់ស្មានផ្ទៃត្រីកោណ។"],"jacobians":["See a square shear into a parallelogram. Compare its area.","មើលការ៉េផ្អៀងទៅជាប្រលេឡូក្រាម។ ប្រៀបធៀបផ្ទៃ។"],"line-integrals":["Two paths climb from A to B with the same potential change.","ផ្លូវពីរឡើងពី A ទៅ B មានបម្រែបម្រួលប៉ូតង់ស្យែលដូចគ្នា។"],"greens-theorem":["Adjacent turns cancel on shared edges. Trace the outer boundary.","ចលនាវិលលុបគ្នាតាមគែមរួម។ តាមមើលព្រំខាងក្រៅ។"],"stokes-theorem":["Bend the surface without changing the gold boundary. Arrows show curl.","ពត់ផ្ទៃដោយរក្សាព្រំមាស។ ព្រួញបង្ហាញរ៉ូទ័រ។"],"divergence-theorem":["Flow leaves through three faces. The faces at coordinate zero contribute zero.","លំហូរចេញតាមមុខបី។ មុខដែលកូអរដោនេសូន្យមិនរួមចំណែកទេ។"],"gaussian-elimination":["Row subtraction rotates the pink equation around the same solution.","ការដកជួរដេកបង្វិលសមីការផ្កាឈូកជុំវិញចម្លើយដដែល។"],"vector-spaces":["In this 3D example, projection drops one coordinate.","ក្នុងឧទាហរណ៍បីវិមាត្រនេះ ចំណោលលុបកូអរដោនេមួយ។"],"eigenvalues":["The gold diagonal stays on its line. Try n = 1 for the other diagonal.","អង្កត់ទ្រូងមាសរក្សាទិស។ សាក n = 1 សម្រាប់អង្កត់ទ្រូងមួយទៀត។"],"least-squares":["Follow the perpendicular from the data point to the fit line.","តាមបន្ទាត់កែងពីចំណុចទិន្នន័យទៅបន្ទាត់ប៉ាន់ស្មាន។"],"singular-values":["Transform a unit circle. The longest semiaxis gives maximum stretch.","បម្លែងរង្វង់ឯកតា។ កន្លះអ័ក្សវែងផ្ដល់ការពង្រីកអតិបរមា។"],"data-science":["Rotate the gold axis. Where do the projected points spread furthest?","បង្វិលអ័ក្សមាស។ តើចំណោលរាលឆ្ងាយបំផុតនៅទិសណា?"],"matrix-calculus":["Walk down the loss surface toward its minimum.","ចុះតាមផ្ទៃខាតបង់ទៅរកអប្បបរមា។"],"linear-programming":["Compare the three corners. Height is the objective value.","ប្រៀបធៀបកំពូលបី។ កម្ពស់ជាតម្លៃអនុគមន៍គោលដៅ។"],"numerical-linear-algebra":["Flatten a circle. The thinner axis is the sensitive direction on inversion.","បង្រួមរង្វង់។ អ័ក្សខ្លីងាយរងឥទ្ធិពលពេលបម្លែងច្រាស។"],"diagonalization":["Apply the final power in the eigenbasis. One axis stays fixed.","អនុវត្តស្វ័យគុណក្នុងបាសផ្ទាល់។ អ័ក្សមួយនៅថេរ។"],"separable-equations":["Compare exponential growth from different initial values.","ប្រៀបធៀបកំណើនអិចស្ប៉ូណង់ស្យែលពីតម្លៃដើមផ្សេងគ្នា។"],"linear-odes":["Trace the rise toward equilibrium until time ln 2.","តាមការកើនទៅលំនឹងរហូតដល់ពេល ln 2។"],"second-order-odes":["Follow the spring through one cycle. Compare the opposite extremes.","តាមរ៉ឺស័រមួយខួប។ ប្រៀបធៀបទីតាំងចុងទាំងពីរ។"],"laplace-transforms":["Exponential weighting reduces the tail. The shaded window ends at t = 3.","ទម្ងន់អិចស្ប៉ូណង់ស្យែលបន្ថយកន្ទុយ។ ផ្ទៃពណ៌ដល់ t = 3។"],"partial-differential-equations":["Compare the cooling surface with the white initial profile.","ប្រៀបធៀបផ្ទៃត្រជាក់នឹងខ្សែសដំបូង។"],"fourier-analysis":["Add the two waves point by point to get the gold signal.","បូករលកពីរតាមចំណុចដើម្បីបានសញ្ញាមាស។"],"nonlinear-dynamics":["Step between the map and the diagonal. Does the orbit settle?","លោតរវាងខ្សែកោង និងអង្កត់ទ្រូង។ តើលំដាប់ទៅរកលំនឹងទេ?"],"mathematical-modeling":["The gold marker is the chosen population. Find the fastest growth.","ចំណុចមាសជាចំនួនប្រជាជនដែលជ្រើស។ រកកំណើនលឿនបំផុត។"],"numerical-analysis":["Compare the gold secant with the tangent as n increases.","ប្រៀបធៀបបន្ទាត់កាត់មាសនឹងបន្ទាត់ប៉ះពេល n កើន។"],"finite-differences":["Compare left and right slopes across the three sample points.","ប្រៀបធៀបជម្រាលឆ្វេង និងស្ដាំតាមចំណុចគំរូបី។"],"continuum-mathematics":["Compare incoming and outgoing arrows as the canal fills.","ប្រៀបធៀបព្រួញចូល និងចេញពេលប្រឡាយពេញទឹក។"],"finite-elements":["Follow the two slopes of the tent. Narrower elements are steeper.","តាមជម្រាលតង់ទាំងពីរ។ ធាតុតូចចង្អៀតមានជម្រាលចោតជាង។"],"random-variables":["Three parts of the weight go to the mint branch and one to pink.","ទម្ងន់បីភាគទៅមែកបៃតង និងមួយភាគទៅមែកផ្កាឈូក។"],"conditional-probability":["Count the mint rainy days among twelve warnings.","រាប់ថ្ងៃភ្លៀងពណ៌បៃតងក្នុងការព្រមានដប់ពីរថ្ងៃ។"],"binomial-distribution":["The gold column counts outcomes with exactly one head.","សសរមាសរាប់លទ្ធផលដែលចេញមុខតែម្ដង។"],"continuous-distributions":["Shade the area up to the chosen probability cutoff.","លាបពណ៌ផ្ទៃរហូតដល់ព្រំដែលបានជ្រើស។"],"central-limit-theorem":["Compare equal-height normal profiles as the sample mean narrows.","ប្រៀបធៀបខ្សែកោងធម្មតាកម្ពស់ស្មើពេលការរាលថយចុះ។"],"statistical-inference":["The gold span marks 1.96 standard errors on each side of the mean.","ខ្សែមាសបង្ហាញកំហុសស្តង់ដារ 1.96 នៅសងខាងមធ្យម។"],"maximum-likelihood":["Find the peak of the relative likelihood curve.","រកកំពូលខ្សែកោងភាវភាពធៀប។"],"stochastic-processes":["Trace four paths. Thicker ribbons carry more probability.","តាមផ្លូវបួន។ ខ្សែក្រាស់មានប្រូបាប៊ីលីតេច្រើន។"],"financial-mathematics":["Compare the two periods. The second earns on the first gain too.","ប្រៀបធៀបពីរគ្រា។ គ្រាទីពីរទទួលកំណើនលើផលចំណេញមុនផង។"],"hypothesis-testing":["Select the far right tail. Only one outcome gives all heads.","មើលកន្ទុយស្ដាំបំផុត។ មានតែលទ្ធផលមួយដែលចេញមុខទាំងអស់។"],"martingales":["Two equally weighted steps leave the mean at the centre.","ជំហានពីរទម្ងន់ស្មើគ្នារក្សាមធ្យមនៅកណ្ដាល។"],"proofs":["Lower the gold L. Count the 2n + 1 new tiles.","ទម្លាក់រាង L ពណ៌មាស។ រាប់ក្រឡាថ្មី 2n + 1។"],"set-theory":["Each branch includes or excludes one element.","មែកនីមួយជ្រើសយក ឬដកធាតុមួយ។"],"real-analysis":["The blue input band keeps the gold line inside the mint output band.","បន្ទះខៀវកំណត់ធាតុចូលឱ្យខ្សែមាសនៅក្នុងបន្ទះបៃតង។"],"metric-spaces":["Compare walking along the blocks with the straight diagonal.","ប្រៀបធៀបការដើរតាមក្រឡានឹងអង្កត់ទ្រូងត្រង់។"],"complex-analysis":["The upper vector turns by arg(2z). The two levels use different scales.","វ៉ិចទ័រខាងលើបង្វិលតាម arg(2z)។ កម្រិតទាំងពីរប្រើមាត្រដ្ឋានផ្សេងគ្នា។"],"residues":["Circle the pole once. Height shows the normalized singular term 1/abs(z).","វិលជុំវិញប៉ូលមួយជុំ។ កម្ពស់បង្ហាញ 1/abs(z)។"],"measure-theory":["Compare widths 2 and 1. Multiply each by its own height.","ប្រៀបធៀបទទឹង 2 និង 1។ គុណនឹងកម្ពស់រៀងៗខ្លួន។"],"functional-analysis":["Each square has area (nx)². Accumulate those slices.","ការ៉េនីមួយមានផ្ទៃ (nx)²។ បូកចំណិតទាំងនេះ។"],"contradiction":["Ignore the gold diagonal. Try n = 1 and count what remains.","មិនរាប់អង្កត់ទ្រូងមាស។ សាក n = 1 រួចរាប់ក្រឡាដែលសល់។"],"abstract-algebra":["Rotate by one vertex. Compare the outlines from above.","បង្វិលមួយកំពូល។ ប្រៀបធៀបគែមពីលើ។"],"rings-and-fields":["Slice the surface at x = n. Its height is the remainder p(n).","កាត់ផ្ទៃត្រង់ x = n។ កម្ពស់របស់វាជាសំណល់ p(n)។"],"galois-theory":["Exchange the two conjugates around their midpoint n.","ប្ដូរចំនួនឆ្លាស់ទាំងពីរជុំវិញចំណុចកណ្ដាល n។"],"representation-theory":["Flip one signed contribution. Add the final arrow signs.","បញ្ច្រាសសញ្ញាមួយ។ បូកសញ្ញាព្រួញចុងក្រោយ។"],"lie-groups":["Follow the turning radius and its perpendicular velocity.","តាមកាំបង្វិល និងវ៉ិចទ័រល្បឿនដែលកែងនឹងវា។"],"number-theory":["Climb the spiral from 2⁰ to 2ⁿ, doubling at each step.","ឡើងតាមវង់ពី 2⁰ ទៅ 2ⁿ ដោយគុណពីររាល់ជំហាន។"],"point-set-topology":["The lower interval maps to the upper one. Endpoints stay excluded.","ចន្លោះក្រោមផ្គូផ្គងទៅចន្លោះលើ។ មិនរាប់ចំណុចចុង។"],"fundamental-group":["Unroll time upward. Count mint turns forward and pink turns backward.","ពេលកើនឡើងលើ។ រាប់ជុំបៃតងទៅមុខ និងជុំផ្កាឈូកត្រឡប់ក្រោយ។"],"differential-geometry":["The gold arrow follows the tangent. The pink arrow points inward.","ព្រួញមាសតាមបន្ទាត់ប៉ះ។ ព្រួញផ្កាឈូកចង្អុលចូលក្នុង។"],"smooth-manifolds":["On a sphere, the gold plane touches at one point and has two directions.","លើស្វ៊ែរ ប្លង់មាសប៉ះមួយចំណុច និងមានទិសឯករាជ្យពីរ។"],"algebraic-geometry":["Follow both branches toward the cusp. The gradient vanishes there.","តាមមែកទាំងពីរទៅចំណុចស្រួច។ ក្រាដ្យង់សូន្យនៅទីនោះ។"],"classical-geometry":["Compare the two shadow triangles. The light rays are parallel.","ប្រៀបធៀបត្រីកោណស្រមោលទាំងពីរ។ កាំពន្លឺស្របគ្នា។"],"combinatorics":["Select an unordered pair. Each edge joins two students.","ជ្រើសគូមិនគិតលំដាប់។ គែមនីមួយភ្ជាប់សិស្សពីរនាក់។"],"networks":["Each vertex meets three edges. Count each edge only once.","កំពូលនីមួយមានបីគែម។ រាប់គែមនីមួយតែម្ដង។"],"algebraic-combinatorics":["Visit a neighbour and return. How many choices are there?","ទៅកំពូលជិតខាង រួចត្រឡប់។ មានប៉ុន្មានជម្រើស?"],"voting":["Count two blocks for first place and one for second.","រាប់ពីរដុំសម្រាប់លេខមួយ និងមួយដុំសម្រាប់លេខពីរ។"],"algorithm-analysis":["Each layer halves the candidates. Follow the exact count in gold.","ស្រទាប់នីមួយកាត់ចំនួនពាក់កណ្ដាល។ មើលចំនួនពណ៌មាស។"],"computation":["Advance one state per symbol. The mint state is the destination.","ផ្លាស់ទីមួយស្ថានភាពក្នុងមួយនិមិត្តសញ្ញា។ ពណ៌បៃតងជាគោលដៅ។"],"information-theory":["Read down the stack. Each gold half selects one bit, 0 or 1.","មើលពីលើចុះក្រោម។ ពាក់កណ្ដាលពណ៌មាសនីមួយៗជ្រើសរើសមួយប៊ីត 0 ឬ 1។"]}
 function model(slug,n,p){
  const parts=[],notes=[],q=.5-.5*cos(PI*p),phase=T*p,turn=phase+PI/3,z0=-1.32
  const put=(kind,pts,c,w,alpha,extra)=>parts.push({kind,pts,c,w,alpha,extra})
  const edge=(a,b,c=ice,w=2,alpha=1)=>put('edge',[a,b],c,w,alpha)
  const line=(pts,c=mint,w=3,alpha=1)=>{for(let i=1;i<pts.length;i++)edge(pts[i-1],pts[i],c,w,alpha)}
  const poly=(pts,c=blue,alpha=.52,border=.65)=>put('poly',pts,c,border,alpha)
  const ball=(v,r=.11,c=gold)=>put('ball',[v],c,r,1)
  const arrow=(a,b,c=gold,w=3)=>{edge(a,b,c,w);put('tip',[lerp(a,b,.88),b],c,w,1)}
  const note=(v,text,c=white)=>notes.push([v,text,c])
  const curve=(f,c=mint,w=3,k=48,a=1)=>line(range(k+1,i=>f(i/k)),c,w,a)
  const circle=(r,z=0,c=mint,w=2,a=T,offset=0)=>curve(t=>rim(r,t*a+offset,z),c,w,56)
  const quad=(x,y,z,dx,dy,c,a=.65)=>poly([[x,y,z],[x+dx,y,z],[x+dx,y+dy,z],[x,y+dy,z]],c,a)
  const box=(x,y,z,dx,dy,dz,c=mint,a=.95)=>{
   const top=[[x,y,z+dz],[x+dx,y,z+dz],[x+dx,y+dy,z+dz],[x,y+dy,z+dz]],bt=top.map(([a,b])=>[a,b,z])
   loop(4,i=>{const j=(i+1)%4;poly([bt[i],bt[j],top[j],top[i]],rgbHex(c,[.61,.4,.52,.74][i]),a,.55)})
   poly(bt,rgbHex(c,.35),a,.4);poly(top,c,a,.75)
  }
  function rgbHex(c,v){return '#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*v).toString(16).padStart(2,'0')).join('')}
  function mesh(f,nx=18,ny=14,col=(u,v)=>spectrum(u),opacity=.72){
   const vs=range(nx+1,i=>range(ny+1,j=>f(i/nx,j/ny)))
   loop(nx,i=>loop(ny,j=>poly([vs[i][j],vs[i+1][j],vs[i+1][j+1],vs[i][j+1]],col((i+.5)/nx,(j+.5)/ny),opacity,.54)))
  }
  function spectrum(x){const a=clamp(x)*4,i=min(3,Math.floor(a)),pal=[blue,ice,mint,gold,pink];return '#'+[1,3,5].map(k=>Math.round(mix(parseInt(pal[i].slice(k,k+2),16),parseInt(pal[i+1].slice(k,k+2),16),a-i)).toString(16).padStart(2,'0')).join('')}
  const ring=(r,z,c,h=.21)=>{mesh((s,t)=>rim(r,T*s,z+h*t),32,1,(s,t)=>rgbHex(c,.63+.25*cos(T*s+1)),.92);poly(range(32,i=>rim(r,T*i/32,z+h)),c,.84);circle(r,z+h,c,1.35)}
  const disc=(r,z,c,a=.36,start=0,end=T)=>{poly([[0,0,z],...range(57,i=>rim(r,start+i*(end-start)/56,z))],c,a,0);circle(r,z,c,2,end-start,start)}
  const sheet=(f,base=z0,c=mint,y=0,stop=1,k=26)=>{
   loop(k,i=>{const a=i*stop/k,b=(i+1)*stop/k,A=f(a),B=f(b);poly([[A[0],y,base],[B[0],y,base],B,A],c,.29,.42)})
   curve(t=>f(t*stop),c,3,k)
  }
  const bars=(vs,focus,c=ice,depth=.88,y=0,scale=0)=>{
   const step=5/vs.length,h=scale||2.9/max(.00001,...vs)
   vs.forEach((v,i)=>{const x=-2.5+i*step;box(x+step*.07,y-depth/2,z0,.86*step,depth,max(.025,v*h),i===focus?gold:typeof c==='function'?c(i):c);if(i===focus)ball([x+step*.5,y,z0+v*h+.18],.092,gold)})
  }
  const beads=(count,point,c=ice,r=.13)=>loop(count,i=>ball(point(i),r,typeof c==='function'?c(i):c))
  const plot=(f,c=mint,y=0,k=56)=>{const fn=t=>[-2.5+5*t,y,f(t)];curve(fn,c,3,k);return fn}
  const strip=(f,c=mint,y=0,limit=1,base=z0)=>{const fn=t=>[-2.5+5*t,y,f(t)];sheet(fn,base,c,y,limit);return fn}
  const stamp=(a,b,c=mint)=>{arrow(a,b,c);ball(b,.1,c)}
  const axes=(z=0)=>{edge([-2.7,0,z],[2.7,0,z],grid,1.4);edge([0,-2.3,z],[0,2.3,z],grid,1.4)}
  const plane=(z=0)=>{for(let i=-4;i<=4;i++){edge([-2,i/2,z],[2,i/2,z],ice,.78,.42);edge([i/2,-2,z],[i/2,2,z],ice,.78,.42)}}
  const orb=(s=1.85,c=.45)=>mesh((i,j)=>rim(s*sin(j*PI),T*i,-s*cos(j*PI)),24,14,(i,j)=>spectrum(.15+.65*j),c)
  const graph=(m,r=2,z=0)=>range(m,i=>rim(r,T*i/m+PI/2,z))
  const cycle=(vs,c=mint,w=2)=>line([...vs,vs[0]],c,w)
  const pt=(i,m)=>i*(m===1?0:4/(m-1))-2
  const count=m=>min(m-1,Math.floor(p*m))
  const parab=(t,y=0)=>[5*t-2.5,y,z0+3*t*t]
  const flag=(v,c=gold)=>{edge([v[0],v[1],z0],v,c,1.6,.85);ball(v,.136,c)}
  let result='',yaw=-.53,pitch=.46
  const say=(s)=>{result=s}
  /*SCIENCE_HELPERS*/
  switch(slug){
  case 'implicit-differentiation':{
   const a=p*T,x=5*cos(a),y=5*sin(a),P=rim(1.92,a),d=[-sin(a),cos(a),0]
   yaw=0;pitch=1.22
   mesh((s,t)=>rim(1.92,s*T,-1.15+t*1.15),44,3,(s,t)=>spectrum(.18+.45*s),.28)
   circle(1.92,0,mint,3);circle(1.92,-1.15,blue,1.4);axes()
   edge(O,P,white,2);edge(P.map((e,i)=>e-1.45*d[i]),P.map((e,i)=>e+1.45*d[i]),gold,4)
   ball(P,.14,pink);ball(O,.065,white)
   note(P,'('+fix(x)+', '+fix(y)+')',gold)
   say(abs(y)<1e-6?t('Vertical tangent','បន្ទាត់ប៉ះឈរ')+' · x = '+fix(x):'dy/dx ≈ '+fix(-x/y));break
  }
  case 'chain-rule':{
   const u=2*n+1
   const vs=[[-2.25,-.8,-1],[-.4,.2,.15],[1.82,1,1.45]]
   vs.forEach((v,i)=>{const [x,y,z]=v;box(x-.48,y-.48,-1.35,.96,.96,z+1.35,[blue,lilac,mint][i]);note(v,['x='+n,'u='+u,'u²='+u*u][i])})
   line(vs,white,2);ball(q<.5?lerp(vs[0],vs[1],2*q):lerp(vs[1],vs[2],2*q-1),.16,gold)
   say('2 × '+2*u+' = '+4*u);break
  }
  case 'product-quotient':{
   const a=1.3+1.7*n/(n+2),b=2.4,d=.04+.56*q,e=.61*d
   box(-1.6,-1.55,-.64,a,b,.58,blue);box(-1.6+a,-1.55,-.64,d,b,.58,mint);box(-1.6,-1.55+b,-.64,a,e,.58,lilac)
   box(a-1.6,b-1.55,-.64,d,e,.58,gold)
   note([a-1.6+d/2,b-1.55+e/2,0],'Δu Δv',gold)
   note([-.8,-.7,0],'uv');note([a-1.6+d/2,-.7,0],'v Δu',mint);note([-.8,b-1.55+e/2,0],'u Δv',lilac)
   say('(uv)′ = u′v + uv′');pitch=.86;break
  }
  case 'linear-approximation':{
   // Subtract the linear trend on the front strip to magnify the error.
   const a=t=>[-2.4+4.8*t,.8,1.1*(t-.5)],b=t=>[-2.4+4.8*t,.8,a(t)[2]+4*(t-.5)**2]
   const v=t=>[a(t)[0],-1.12,4*(t-.5)**2-1.1],x=.5+.5*q
   curve(a,mint,3);curve(b,lilac,3);sheet(v,-1.1,gold,-1.12)
   edge(a(x),b(x),gold,4);edge(b(x),v(x),white,1.4);ball(b(x),.13,pink);ball(v(x))
   note(a(.16),'L',mint);note(b(.91),'x²',lilac);note(v(x),'h²',gold)
   say('h = '+fix(q*.1)+'  ·  x² − L = '+fix(.01*q*q));yaw=-.24;break
  }
  case 'inverse-functions':{
   pitch=1.04;yaw=-.17
   const f=t=>[4*t-2,4*t*t-2,-.38],g=t=>[4*t*t-2,4*t-2,.38]
   curve(f,mint);curve(g,pink);edge([-2,-2,0],[2,2,0],white,1.5)
   loop(11,i=>edge(f(i/10),g(i/10),lilac,1,.42))
   const h=.08+.88*q;edge(f(h),g(h),gold,2.5);ball(f(h));ball(g(h))
   note(f(.67),'x²',mint);note(g(.72),'√x',pink);say('2n × 1/(2n) = 1');break
  }
  case 'related-rates':{
   let r=1.12+n*.07,dr=.05+.45*q
   ring(r,-.36,mint,.24);mesh((u,v)=>rim(r+dr*v,T*u,-.12),44,3,()=>gold,.78)
   circle(r+dr,-.12,gold,2.4);stamp([0,0,-.07],rim(r,-.48,-.07),white);note(O,'r = '+n);say('dA/dt = '+2*n+'π cm²/s');pitch=.83;break
  }
  case 'mean-value-theorem':case 'numerical-analysis':case 'newtons-method':{
   const mvt=slug==='mean-value-theorem',root=slug==='newtons-method'
   strip(x=>z0+3*x*x,blue,0);yaw=-.37
   if(root){
    const a=max(n,1.5),x=n/a,s=2/(a*a),end=(x+s/x)/2
    const X=t=>5*t-2.5,Y=t=>z0+3*t
    edge([X(0),0,Y(s)],[X(1),0,Y(s)],mint,2.5)
    const v=[X(x),0,Y(x*x)],w=[X(end),0,Y(s)]
    edge(v,w,gold,3);ball(v,.12,pink);ball(lerp(v,w,q));note(w,'x₁ = '+fix((n+2/n)/2));note(v,'x₀ = '+n,pink)
    say('x₁ = (n + 2/n)/2')
   }else{
    const a=mvt?0:2/3,b=mvt?1:a+1/(3*n),c=mvt?.5:a
    const at=t=>parab(t),v=at(c),l=.31
    edge(at(a),at(b),gold,3);edge([v[0]-5*l,0,v[2]-6*c*l],[v[0]+5*l,0,v[2]+6*c*l],mint,3)
    ball(at(a));ball(at(b));ball(v,.125,mint);ball(lerp(at(a),at(b),q),.09,white)
    note(v,mvt?'c = '+fix(n/2):'f′(2) = 4',mint);say(mvt?'2c = '+n:'Dₕ − 4 = '+fix(1/n))
   }break
  }
  case 'optimization':{
   const a=.19+3.62*q,b=4-a
   box(-a/2,-b/2,-.54,a,b,.23,mint)
   for(const x of [-1,1])for(const y of [-1,1])box(x*a/2-.05,y*b/2-.05,-.32,.1,.1,.57,gold)
   for(const z of [-.13,.1])cycle([[-a/2,-b/2,z],[a/2,-b/2,z],[a/2,b/2,z],[-a/2,b/2,z]],gold)
   cycle([[-1,-1,-.6],[1,-1,-.6],[1,1,-.6],[-1,1,-.6]],pink,2.5)
   say('A = '+fix(a*b*n*n/4)+' m²   ·   max = '+n*n+' m²');pitch=.74;break
  }
  case 'lhopital':{
   const f=strip(t=>2*(exp(1.62*(t-.5))-1)-.45,lilac),x=.99-.49*q
   flag(f(x));edge(f(.5),f(x),gold,3);ball(f(.5),.11,white)
   edge([-2.5,0,-.45],[2.5,0,-.45],ice,1.5);edge([-2,0,-1.746],[2,0,.846],mint,2)
   say('x → 0   ·   (exp(nx) − 1)/x → '+n);break
  }
  case 'logarithmic-differentiation':{
   const x=t=>n*(.15+1.35*t),f=t=>x(t)*log(x(t)),a=log(n)+1
   const z=y=>z0+3*(y+.38)/(f(1)+.38),at=t=>[5*t-2.5,0,z(f(t))]
   mesh((s,t)=>[5*s-2.5,t*1.25,at(s)[2]],32,4,(s,t)=>spectrum(s),.66)
   curve(at,mint);curve(t=>[5*t-2.5,0,z(n*log(n)+a*(x(t)-n))],gold)
   ball(at(.85/1.35),.135,pink);ball(at(q),.105,white);note(at(.85/1.35),'x = '+n,pink)
   say('ln y = x ln x  ·  y′/y = '+fix(a));yaw=-.23;break
  }
  case 'fundamental-theorem':{
   const f=t=>z0+2.9*(1+n*n*t)/(1+n*n),s=.03+.97*q
   const a=strip(f,mint,0,s);plot(f,ice);flag(a(s))
   edge([-2.5,0,z0],[2.5,0,z0],grid)
   note(a(s),'t = '+fix(n*n*s),gold);say('G′('+n+') = '+(2*n*(1+n*n)));break
  }
  case 'integration-by-parts':{
   // In (u,v) coordinates the two regions partition the rectangle [0,1] × [0,e].
   const f=t=>[-2+4*t,0,z0+3*exp(t-1)]
   loop(24,i=>{const a=f(i/24),b=f((i+1)/24)
    for(const upper of [0,1]){
     const z=upper?z0+3:z0,y=(upper?1:-1)*q*.9
     poly([[a[0],y,z],[b[0],y,z],[b[0],y,b[2]],[a[0],y,a[2]]],upper?gold:mint,.74)
    }
   })
   for(let d of [-1,1])curve(t=>[f(t)[0],d*q*.9,f(t)[2]],d>0?gold:mint)
   note([-.96,.65,1.05],'∫ u dv',gold);note([.4,-.6,-.3],'∫ v du',mint);say(n+' × [e − (e−1)] = '+n);break
  }
  case 'partial-fractions':{
   const f=t=>.7+3*t
   const a=plot(t=>1.55/f(t),mint,-1.3*(1-q)),b=plot(t=>-1.55/(f(t)+2),pink,1.3*(1-q)),c=plot(t=>1.55/f(t)-1.55/(f(t)+2),gold)
   for(const v of [a,b,c])flag(v(.1+.85*q),v===c?gold:white)
   note(a(.18),'A/x',mint);note(b(.68),'B/(x+2)',pink);say('A = '+n+'/2   ·   B = −'+n+'/2');break
  }
  case 'improper-integrals':{
   const s=.05+.95*q,fn=t=>z0+3/(1+5*t)**(n+1)
   plot(fn,ice);const a=strip(fn,mint,0,s);flag(a(s));note(a(s),'R = '+fix(1+5*s),gold)
   say('A(R) ≈ '+fix((1-(1+5*s)**(-n))/n)+'   ·   A(∞) = 1/'+n);break
  }
  case 'solids-of-revolution':{
   const k=14,active=count(k)
   loop(k,i=>{let r=1.95*(i+.5)/k;ring(r,-1.8+3.65*i/k,i===active?gold:spectrum(i/k),.215)})
   edge([0,0,-1.8],[0,0,2.2],white,1.4)
   edge([0,0,-1.8],rim(1.95,-1.3,1.85),gold,3)
   const z=-1.8+(active+.5)*3.65/k
   circle(1.95*(active+.5)/k,z,gold,4)
   say('r = x  ·  ΔV ≈ πx² Δx  ·  V/π ≈ '+fix(n**3/3));pitch=.39;break
  }
  case 'parametric-curves':{
   const a=[-1.65,-2.2,-.43],b=[1.65,-2.2,-.43],d=[1.65,2.2,-.43],v=lerp(a,d,q)
   poly([a,b,d],blue,.38);line([a,b,d],mint);edge(a,d,gold,3.4);ball(v,.15,gold)
   note(lerp(a,b,.5),'3t',mint);note(lerp(b,d,.5),'4t',mint);note(v,'5t',gold)
   pitch=.97;yaw=.12;say('t = '+fix(q*n)+'  ·  L = '+fix(5*n*q));break
  }
  case 'polar-coordinates':{
   const a=(.015+.985*q)*PI/2;pitch=.91;yaw=-.05
   disc(2.38,0,blue,.15);disc(2.38,.03,mint,.54,0,a)
   loop(13,i=>edge(O,rim(2.38,i*PI/24),white,1,.6));stamp(O,rim(2.38,a,.05));note(O,'r = '+n)
   say('θ = '+fix(a)+' rad  ·  A ≈ '+fix(n*n*a/2));break
  }
  case 'taylor-series':{
   // Local plot in u = nx, with first and second order.
   const tr=t=>2.65*t-1.3
   const a=plot(t=>.69*exp(tr(t))-.84,mint,0)
   const b=plot(t=>.69*(1+tr(t)+tr(t)**2/2)-.84,gold,-.23)
   plot(t=>.69*(1+tr(t))-.84,lilac,.23)
   for(const g of [a,b])flag(g(q),g===a?mint:gold)
   note(a(.98),'exp(nx)',mint);note(b(.41),'P₂',gold)
   say('P₂(1) = '+(1+n+n*n/2)+'  ·  u = nx');break
  }
  case 'convergence-tests':{
   const r=.48+q*.72
   bars(range(12,i=>r**(i+1)/(i+1)),count(12),i=>spectrum(i/12))
   say('x/n = '+fix(r)+'   ·   R = '+n+(r>=1?'   ✕':'   ✓'));break
  }
  case 'numerical-integration':{
   const k=1+Math.floor(7.99*q)
   strip(t=>z0+3*t*t,mint,0)
   loop(k,i=>{const a=parab(i/k),b=parab((i+1)/k)
    poly([[a[0],-.4,z0],[b[0],-.4,z0],[b[0],-.4,b[2]],[a[0],-.4,a[2]]],gold,.26)
    edge([a[0],-.4,a[2]],[b[0],-.4,b[2]],gold,3)
   })
   say('T'+['','₁','₂','₃','₄','₅','₆','₇','₈'][k]+' ≈ '+fix(n**3*(1/3+1/(6*k*k))));break
  }
  case 'directional-derivatives':case 'lagrange-multipliers':case 'matrix-calculus':{
   const lag=slug==='lagrange-multipliers',mat=slug==='matrix-calculus'
   const F=(x,y)=>[x,y,z0+(mat?.53*x*x+.1325*y*y:.35*(x*x+y*y))]
   mesh((u,v)=>F(4*u-2,4*v-2),18,18,(u,v)=>spectrum(.9-1.6*((u-.5)**2+(v-.5)**2)),.72)
   if(lag){
    const f=r=>F(-.55+2.55*r,2-2.55*r);curve(f,gold,4)
    flag(f(q));ball(f(.5),.15,pink);note(f(.5),'(n, n)',pink)
    say('x+y = '+2*n+'  ·  min = '+2*n*n)
   }else if(mat){
    const a=(n-.5)*1.9/n;curve(t=>F(a*t,0),gold,4);stamp(F(a,0),F(a*(1-q),0),pink)
    note(F(0,0),'L = 0');say('∂L/∂x₁ = '+(4*n-2))
   }else{
    const x=n/(n+1)*1.24,y=1.24/(n+1),P=F(x,y)
    const path=t=>F(x+.6*t,y+.8*t)
    curve(t=>path(2*t-1),white,2.8);stamp(P,path(.38+.6*q));ball(P,.125,pink)
    note(P,'('+n+', 1)',pink);say('∇f · (3/5, 4/5) = '+fix((6*n+8)/5))
   }pitch=.57;break
  }
  case 'multiple-integrals':{
   const k=14,s=4/k
   loop(k,i=>box(-2+i*s,-2,-.7,.95*s,s*(i+.5),.59,i===count(k)?gold:spectrum(i/k)))
   edge([-2,-2,0],[2,2,0],white,2)
   note([.1,.1,0],'y = x');say('∫₀ⁿ x dx = '+n*n/2);pitch=.94;break
  }
  case 'jacobians':case 'eigenvalues':case 'singular-values':case 'numerical-linear-algebra':case 'diagonalization':{
   const jac=slug==='jacobians',eig=slug==='eigenvalues',sv=slug==='singular-values',cond=slug==='numerical-linear-algebra'
   const a=jac?n:eig?n:sv?-2*n:cond?1:2**n,b=jac?1:eig?1:0,c=eig?1:0,d=jac?3:eig?n:cond?1/n:1
   const l=max(abs(a)+b,abs(c)+d,1),r=2.2/l
   const F=(x,y)=>[r*mix(x,a*x+b*y,q),r*mix(y,c*x+d*y,q),.42]
   const old=(x,y)=>[r*x,r*y,-.87]
   for(const [f,col] of [[old,grid],[F,mint]]){
    if(sv||cond){curve(t=>f(cos(T*t),sin(T*t)),col,3);loop(16,i=>edge(f(0,0),f(cos(T*i/16),sin(T*i/16)),col,1.1))}
    else{mesh((u,v)=>f(u*2-1,v*2-1),8,8,(u,v)=>f===old?blue:spectrum((u+v)/2),f===old?.32:.61)}
   }
   for(const i of [-1,1])for(const j of [-1,1]){const x=i*(sv||cond?.707:1),y=j*(sv||cond?.707:1);edge(old(x,y),F(x,y),ice,1,.66)}
   const x=1,y=eig?1:0
   stamp(F(0,0),F(x,y),gold);stamp(F(0,0),F(eig?-1:0,1),pink)
   note(F(x,y),eig?'v':jac?'u':'e₁',gold)
   say(jac?'det J = '+3*n:eig?'Av = '+(n+1)+'v':sv?'σₘₐₓ = '+2*n:cond?'κ₂ = '+n:'tr(Aⁿ) = '+(2**n+1));pitch=.87;break
  }
  case 'line-integrals':{
   const F=(x,y)=>[4*x-2,3*y-1.5,z0+3*(n*n*x*x+y)/(n*n+1)]
   mesh(F,16,12,(u,v)=>spectrum(.18+.64*u),.55)
   const f=t=>F(t,t),g=t=>F(t,t*t*t)
   curve(f,gold,3.4);curve(g,mint,3.4);ball(f(q));ball(g(q),.12,mint);note(f(0),'A');note(f(1),'B')
   say('φ(B) − φ(A) = '+(n*n+1));break
  }
  case 'greens-theorem':{
   const L=4.6,H=L/n,k=min(12,n)
   for(let i=0;i<k;i++){
    const x=-L/2+i*L/k,y=-H/2,z=.1
    quad(x,y,0,L/k,H,colors[i%3],.38)
    const f=t=>[x+L/k*(.5+.36*cos(t)),y+H*(.5+.36*sin(t)),z]
    curve(t=>f(phase+t*5.2),mint,2,23);arrow(f(phase+4.95),f(phase+5.27),gold,2)
   }
   const vs=[[-L/2,-H/2,0],[L/2,-H/2,0],[L/2,H/2,0],[-L/2,H/2,0]]
   cycle(vs,pink,3);loop(4,i=>arrow(vs[i],lerp(vs[i],vs[(i+1)%4],.6),pink,3))
   pitch=.92;say('Qₓ − Pᵧ = 2  ·  ∮ = '+2*n);break
  }
  case 'stokes-theorem':{
   const h=(x,y)=>[x,y,-.75+.08*(4-x*x)*(4-y*y)*q]
   mesh((i,j)=>h(4*i-2,4*j-2),14,14,(i,j)=>spectrum(.22+.63*j))
   const v=[[-2,-2,-.75],[2,-2,-.75],[2,2,-.75],[-2,2,-.75]]
   cycle(v,gold,3);loop(4,i=>arrow(v[i],lerp(v[i],v[(i+1)%4],.6),gold))
   for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){let P=h(i,j);arrow(P,[i,j,P[2]+1],mint,2.5)}
   say('curl F = (0,0,1)  ·  ∮ = '+n*n);break
  }
  case 'divergence-theorem':{
   box(-1.25,-1.25,-1.25,2.5,2.5,2.5,ice,.22)
   loop(3,i=>{for(let j of [-.7,.7])for(let k of [-.7,.7]){
    let v=[1.25,j,k],w=v.slice(i).concat(v.slice(0,i)),P=w.map(x=>x===1.25?2.25:x)
    arrow(w,P,[mint,gold,pink][i]);ball(lerp(w,P,q),.073,white)
   }})
   say('3 × '+n+'³ = '+3*n**3);break
  }
  case 'gaussian-elimination':{
   const f=(x,y)=>[x,y,-.69]
   plane(-.69)
   for(let i=0;i<2;i++){
    const slope=i?-(2-2*q)/(3-2*q):-1,col=i?pink:mint
    const A=f(-2,-2*slope),B=f(2,2*slope)
    poly([A,B,[2,2*slope,1.2],[-2,-2*slope,1.2]],col,.43);edge(A,B,col,3)
   }
   edge([0,0,-.69],[0,0,1.2],gold,4);ball([0,0,1.2]);note([0,0,1.2],'('+n+', 2)',gold)
   say('R₂ − 2R₁   ⇒   y = 2');yaw=.4;pitch=.8;break
  }
  case 'vector-spaces':case 'least-squares':{
   const ls=slug==='least-squares'
   plane(-.86);quad(-2,-2,-.86,4,4,blue,.23)
   if(ls){
    edge([-2,-2,-.86],[2,2,-.86],mint,4)
    const v=[.42,.42,-.86],b=[1.52,-.68,1.76]
    stamp([-2,-2,-.86],v,mint);edge(v,b,pink,3)
    ball(lerp(b,v,q),.16);note(b,'b',pink);note(v,'x = '+(n+2),mint)
    say('Σ(bᵢ − x) = 0')
   }else{
    loop(9,i=>{const a=[i%3*1.35-1.35,Math.floor(i/3)*1.35-1.35,1.05+.68*sin(i)],b=[a[0],a[1],-.86]
     edge(a,b,white,1);ball(b,.09,mint);ball(lerp(a,b,q),.14,colors[i%5])})
    say('(n + 2) − 2 = '+n)
   }break
  }
  case 'linear-programming':{
   const f=(x,y)=>[4*x-2,4*y-2,-1.25+3*x+2*y]
   const vs=[f(0,0),f(1,0),f(0,1)]
   poly(vs,mint,.45);cycle(vs,mint,2.5)
   for(let i=0;i<3;i++){const v=vs[i];flag(v,[ice,gold,pink][i]);note(v,['0','3n','2n'][i])}
   ball(f(q,1-q),.17,gold);say('3x + 2y ≤ '+3*n);break
  }
  case 'separable-equations':case 'linear-odes':case 'laplace-transforms':case 'financial-mathematics':{
   const sep=slug==='separable-equations',lap=slug==='laplace-transforms',fin=slug==='financial-mathematics'
   const h=sep?t=>n*4**t:lap?t=>(n+3*t)*exp(-6*t):fin?t=>n*1.1**(2*t):t=>n*(1-.5**t)
   const K=3/max(h(0),h(1)),f=t=>z0+h(t)*K,s=strip(f,mint,0,q)
   if(lap)plot(t=>z0+2*(n+3*t)/(n+3),pink,1)
   else if(fin)loop(3,i=>box(i*2.5-2.7,.3,z0,.4,.65,K*h(i/2),colors[i]))
   else loop(5,i=>plot(t=>z0+K*h(t)*(.2+i*.16),colors[i],.3*(i+1),34))
   flag(s(q));note(s(q),fix(h(q)),gold)
   say(lap?'Y(2) = '+fix(n/2+.25):fin?'B₂ = '+fix(1.21*n):'y(ln 2) = '+fix(h(1)));break
  }
  case 'second-order-odes':{
   const f=t=>[-2.38+4.8*t,.75,1.38*cos(T*t)]
   curve(f,ice);const a=[f(p)[0],-.6,f(p)[2]]
   edge(f(p),a,white,1.5);ball(a,.29,gold);ball(f(p),.1)
   curve(t=>[a[0]+.21*sin(18*T*t),-.6+.21*cos(18*T*t),mix(2.1,a[2],t)],mint,2,162)
   edge([-2.5,-.6,2.1],[2.5,-.6,2.1],lilac,4)
   say('y(t) = '+fix(n*cos(phase))+'  ·  y(π/2) = −'+n);yaw=-.24;pitch=.27;break
  }
  case 'partial-differential-equations':{
   const F=(u,v,t)=>[5*u-2.5,3*v-1.5,1.58-1.9*(2*u-1)**2-t]
   mesh((u,v)=>F(u,v,q),24,10,(u,v)=>spectrum(.97-.55*(2*u-1)**2-.34*q),.88)
   curve(s=>F(s,.5,0),white,1.7)
   loop(5,i=>{let a=F(.18+.16*i,.5,q);arrow(a,[a[0],a[1],a[2]-.69],ice,2)})
   note(F(.5,.5,q),'T = '+fix(100-n*q),gold);say('uₜ = −'+4*n+'   ·   t = '+fix(q/4));break
  }
  case 'fourier-analysis':{
   const r=1.8/(3+n),f=t=>n*sin(T*t),g=t=>3*cos(T*2*t)
   const paths=[plot(t=>r*f(t),mint,-1.47),plot(t=>r*g(t),pink,0),plot(t=>r*(f(t)+g(t)),gold,1.47)]
   line(paths.map(f=>f(p)),white,1.5);paths.forEach((f,i)=>ball(f(p),.12,[mint,pink,gold][i]))
   say('b₁ = '+n+'  ·  a₂ = 3');yaw=-.44;pitch=.61;break
  }
  case 'nonlinear-dynamics':case 'mathematical-modeling':{
   if(slug==='nonlinear-dynamics'){
    const f=x=>n*x*(1-x)/4,F=(x,y,z=0)=>[4.2*x-2.1,z,3.3*y-1.4]
    curve(t=>F(t,f(t)),mint,3);edge(F(0,0),F(1,1),white,1.6)
    let x=.22
    loop(9,i=>{const y=f(x);if(i<=count(9)){line([F(x,x,-i*.15),F(x,y,-i*.15),F(y,y,-i*.15)],colors[i%7],2.3);ball(F(y,y,-i*.15),.076,colors[i%7])}x=y})
    say('f′(0) = '+n/4);pitch=.23;yaw=-.32
   }else{
    const f=t=>z0+2.94*(4*t*(1-t)),g=strip(f,mint)
    flag(g(n/20));ball(g(q),.11,pink);note(g(.5),'K/2',white);note(g(n/20),'P = '+n,gold)
    say('P′ = '+fix(n*(20-n)/20))
   }break
  }
  case 'finite-differences':case 'finite-elements':{
   const hat=slug==='finite-elements',w=hat?2.6/sqrt(n):2.34
   const vs=[[-w,0,z0],[0,0,1.45],[w,0,z0]]
   if(hat){
    for(let i=0;i<2;i++){
     const a=vs[i],b=vs[i+1],c=i?pink:mint
     mesh((s,t)=>[mix(a[0],b[0],s),2*t-1,mix(a[2],b[2],s)],8,4,()=>c)
     edge(a,b,c,3)
    }
    say('h = 1/'+n+'  ·  Kᵢᵢ = '+2*n)
   }else{
    const f=t=>1.45-2.77*(2*t-1)**2
    plot(f,lilac,.3);loop(3,i=>{const v=vs[i];box(v[0]-.28,-.45,z0-.16,.56,.78,.16+v[2]-z0,i===1?gold:ice);note(v,i===1?String(n):'0')})
    say('Δ²u/h² = −'+fix(n/2))
   }
   line(vs,gold,3);ball(q<.5?lerp(vs[0],vs[1],2*q):lerp(vs[1],vs[2],2*q-1),.14,white);break
  }
  case 'continuum-mathematics':{
   box(-2.1,-1.1,-1.1,4.2,2.2,2.4,ice,.1)
   const z=-.52+(12-n)*q*.12
   box(-2,-1,-1,4,2,z+1,blue,.62)
   loop(12,i=>{let d=i/6-1
    arrow([-3,d,1.25],[-1.58,d,.98],mint,1.6);ball([-3+1.4*((p+i/12)%1),d,1.24-.24*((p+i/12)%1)],.057,white)
    if(i<n)arrow([1.5,d,-.59],[3,d,-.85],gold,1.7)})
   note([-2.35,0,1.35],'12',mint);note([2.7,0,-.72],String(n),gold);say('ΔV = '+fix(5*q*(12-n))+' m³');break
  }
  case 'random-variables':{
   const v=[-1,0,.14],a=[-2,0,1.3],b=[2,0,1.3]
   line([a,v,b],white,2);ball(a,.39,mint);ball(b,.27,pink)
   for(const w of [a,b])ball(lerp(v,w,q),.09,gold)
   note(a,'¾ × 2',mint);note(b,'¼ × '+n,pink)
   box(-1.13,-.4,z0,.26,.8,1.47,lilac);ball(v,.18,gold);note(v,'E = '+(n+6)/4,gold)
   say('¾·2 + ¼·'+n+' = '+(n+6)/4);break
  }
  case 'martingales':{
   const A=[-2,0,0],B=[2,0,1.45],C=[2,0,-1.45],D=[2,0,0]
   for(const [v,c] of [[B,mint],[C,pink]]){
    const f=t=>[4*t-2,sin(PI*t)*v[2]*.64,v[2]*t]
    curve(f,c,4);ball(v,.19,c);ball(f(q),.13,gold)
   }
   edge(A,D,gold,2);edge(B,C,white,1.5);ball(A,.24,gold);ball(D,.11,white)
   note(A,'Xₜ = '+n,gold);note(B,String(n+2),mint);note(C,String(n-2),pink);note(D,'E = '+n)
   say('½(n−2) + ½(n+2) = '+n);yaw=-.23;pitch=.3;break
  }
  case 'conditional-probability':case 'voting':{
   const vote=slug==='voting'
   loop(12,i=>{let x=(i%4-1.5)*1.16,y=(Math.floor(i/4)-1)*1.12,h=i<n?1.32:.42
    box(x-.44,y-.44,-.85,.88,.88,.2,blue)
    const k=i<n?mint:lilac
    if(vote){loop(i<n?2:1,j=>box(x-.32,y-.32,-.6+.53*j,.64,.64,.46,k))}
    else ball([x,y,-.25+(i<n?.42:0)],.31,k)
    if(i===count(12))ball([x,y,.99],.12,gold)
   });pitch=.75;say(vote?'2 × '+n+' + '+(12-n)+' = '+(n+12):'P(R ∣ W) = '+n+'/12');break
  }
  case 'binomial-distribution':case 'hypothesis-testing':{
   const H=slug==='hypothesis-testing',v=[1]
   for(let i=1;i<=n;i++)v.push(v[i-1]*(n+1-i)/i)
   const k=H?n:1
   if(H){
    const a=2.82/max(...v),w=5/(n+1)
    v.forEach((v,i)=>{const x=w*(i+.5)-2.5,z=z0+a*v
     edge([x,0,z0],[x,0,z],i===n?gold:lilac,5);ball([x,0,z],min(.19,w*.35),i===n?gold:ice)})
    note([2.5-w/2,0,z0+a],'1/'+2**n,gold)
    ball([w*(count(n+1)+.5)-2.5,0,z0-.32],.12,pink)
   }else bars(v,k,i=>i===count(n+1)?lilac:ice)
   loop(n,i=>ball([-2.3+(i+.5)*4.6/n,-1.25,-.96],.125,H||i===count(n)?gold:blue))
   say('P(X = '+k+') = '+v[k]+' / '+2**n);break
  }
  case 'continuous-distributions':{
   const bound=n/12;plot(t=>z0+3*t,ice)
   const f=strip(t=>z0+3*t,mint,0,bound);flag(f(bound));ball(f(q*bound),.11,white)
   note(f(bound),'x = '+fix(bound),gold);say('P = '+n*n+'/144');break
  }
  case 'central-limit-theorem':case 'statistical-inference':case 'maximum-likelihood':{
   const ML=slug==='maximum-likelihood',CI=slug==='statistical-inference'
   const f=t=>ML?((t*20/n)**n)*(((1-t)*20/(20-n))**(20-n)):exp(-.5*((t-.5)*(4*n))**2)
   const F=t=>z0+2.8*f(t),k=ML?n/20:.5
   if(!ML&&!CI)for(let j=1;j<=3;j++)plot(t=>z0+2.8*exp(-.5*((t-.5)*4*n**(1-j/3))**2),[mint,lilac,pink][j-1],j*.69)
   const a=strip(F,ice);flag(a(k));ball(a(.025+.95*q),.11,pink)
   if(CI){const d=1.96/(4*n);const A=a(.5-d),B=a(.5+d);edge(A,B,gold,4);ball(A);ball(B)}
   note(a(k),ML?'p̂ = '+fix(n/20):'μ',gold)
   say(ML?'p̂ = '+n+'/20':CI?'± '+fix(9.8/n):'SE = '+fix(6/n));break
  }
  case 'stochastic-processes':{
   const v=[[-2,0,.98],[-2,0,-.98],[2,0,.98],[2,0,-.98]],w=[n/12,1-n/12]
   loop(4,i=>{const a=v[i>>1],b=v[2+i%2],f=t=>[mix(a[0],b[0],t),sin(PI*t)*(i%2?1:-1)*.66,mix(a[2],b[2],t)]
    const prob=w[i>>1]*(i===0||i===3?.8:.2)
    curve(f,i%2?lilac:mint,.7+prob*12);if(prob)ball(f(p),.07+.12*sqrt(prob),gold)
   })
   for(const [i,a] of v.entries())ball(a,.25,i%2?lilac:mint)
   note(v[0],n+'/12');note(v[2],fix(.2+n/20));say('pₜ₊₁ = 0.8pₜ + 0.2(1−pₜ)');yaw=.26;break
  }
  case 'rings-and-fields':{
   const h=3/((n+2)**2),a=n/(n+1)
   const F=t=>[5*t-2.5,0,z0+h*(1+t*(n+1))**2],u=F(a)
   mesh((s,t)=>[F(s)[0],2*t-1,F(s)[2]],24,5,(s,t)=>spectrum(s),.64)
   const v=F(q);edge([v[0],0,z0],v,white,2);ball(v,.13,pink)
   box(u[0]-.035,-1.22,z0,.07,2.44,u[2]-z0,gold,.67);ball(u,.15,gold)
   edge([u[0],-1,u[2]],[u[0],1,u[2]],gold,4)
   note(u,'p('+n+') = '+(n+1)**2,gold);say('p(x) = (x−'+n+')(x+'+(n+2)+') + '+(n+1)**2);yaw=-.31;break
  }
  case 'proofs':case 'contradiction':{
   const diff=slug==='contradiction',m=diff?n:n+1,d=4.1/m
   loop(m,i=>loop(m,j=>{
    const active=diff?i===j:i===n||j===n
    box((i-m/2)*d,(j-m/2)*d,-.42+(active?.7*(1-q):0),d*.94,d*.94,.28,active?gold:colors[(i+j)%2])
   }))
   say(diff?n+'² − '+n+' = '+n*(n-1):n+'² + '+(2*n+1)+' = '+m*m);pitch=.91;break
  }
  case 'information-theory':{
   // Each new answer selects one half of the remaining probability mass.
   const bits=n,path=count(2**bits)
   for(let i=0;i<bits;i++){
    const z=1.48-3*(i+.5)/bits,r=1.99-.83*i/bits,b=(path>>(bits-1-i))&1
    for(let k=0;k<2;k++)disc(r,z,k===b?gold:k?lilac:mint,k===b?.61:.27,k*PI+.035,(k+1)*PI-.035)
    ball(rim(.74*r,b?1.5*PI:PI/2,z+.04),.11,white)
   }
   note([0,0,1.55],path.toString(2).padStart(n,'0'),gold)
   say('H = log₂('+2**n+') = '+n+' '+(n===1?'bit':'bits'));pitch=.42;break
  }
  case 'set-theory':{
   const bits=min(5,n)
   for(let row=0;row<=bits;row++){
    const spot=(r,i)=>[(i+.5)*5/2**r-2.5,(bits/2-r)*.47,1.57-3*r/bits]
    loop(2**row,i=>{
     const v=spot(row,i),on=i===count(2**row)
     if(row)edge(spot(row-1,i>>1),v,on?gold:i%2?lilac:mint,on?3:1.5)
     ball(v,row===5?.055:.095,on?gold:row===bits?mint:ice)
    })
   }
   note([0,bits*.235,1.57],'∅');say('2^'+n+' = '+2**n+(n>5?'  ·  '+t('5 levels shown','បង្ហាញ ៥ កម្រិត'):''));yaw=.09;break
  }
  case 'real-analysis':{
   const d=2.3/n
   box(-d,-.7,-1.5,2*d,1.4,3,blue,.18)
   box(-2.5,-.6,-.91,5,1.2,1.82,mint,.16)
   edge([-1.5*d,0,-1.365],[1.5*d,0,1.365],gold,3)
   ball([d*(2*q-1),0,.91*(2*q-1)],.14,white)
   note([d,0,-1.25],'δ = 1/'+n,ice);note([1.74,0,.91],'ε = 1',mint);say('nδ = 1');pitch=.2;yaw=-.36;break
  }
  case 'metric-spaces':{
   const d=4.6/max(n,3),a=[-n*d/2,-1.5*d,0],b=[n*d/2,-1.5*d,0],c=[n*d/2,1.5*d,0]
   loop(n,i=>loop(3,j=>box(a[0]+i*d,a[1]+j*d,-.36,d*.95,d*.95,.29,blue,.56)))
   line([a,b,c],gold,4);edge(a,c,pink,2)
   const k=q*(n+3);ball(k<n?lerp(a,b,k/n):lerp(b,c,(k-n)/3),.13,white)
   note(lerp(a,b,.5),String(n),gold);note(lerp(b,c,.5),'3',gold);say('d₁ = '+(n+3));pitch=.99;break
  }
  case 'complex-analysis':{
   const theta=atan2(n,1),a=phase
   const f=(s,r,z)=>rim(r,s,z)
   circle(1,-1,mint);circle(1.95,1,lilac)
   loop(16,i=>edge(f(i*T/16,1,-1),f(i*T/16+theta,1.95,1),ice,1,.48))
   stamp([0,0,-1],f(a,1,-1),mint);stamp([0,0,1],f(a+theta,1.95,1),gold)
   edge(f(a,1,-1),f(a+theta,1.95,1),gold,2)
   say('f′(z) = 2 + '+2*n+'i  ·  θ ≈ '+fix(theta));break
  }
  case 'residues':{
   mesh((s,t)=>{const r=.26+1.97*t;return rim(r,T*s,1/r-1.68)},30,12,(s,t)=>spectrum(1-t),.53)
   circle(1,-.68,gold,3.6);edge([0,0,z0],[0,0,2.3],pink,3);ball(rim(1,phase,-.68),.15,gold)
   note([0,0,2.3],'z = 0',pink);say('Res₀ = '+n+'   ·   ∮ = '+2*n+'πi');break
  }
  case 'measure-theory':{
   const a=2.9/max(n,3)
   box(-2.4,-.8,z0,3.2,1.6,n*a,mint,.82);box(.8,-.8,z0,1.6,1.6,3*a,lilac,.85)
   note([-.8,0,z0+n*a],'2 × '+n,mint);note([1.6,0,z0+3*a],'1 × 3',lilac)
   const x=4.8*q-2.4;flag([x,-.85,z0+(x<.8?n:3)*a]);say('∫ f dμ = '+(2*n+3));break
  }
  case 'functional-analysis':{
   const r=1.8
   mesh((s,t)=>[4*s-2,r*s*t,-1.08],16,6,()=>blue)
   mesh((s,t)=>[4*s-2,0,-1.08+r*s*t],16,6,()=>lilac)
   mesh((s,t)=>[4*s-2,r*s*t,-1.08+r*s],16,6,(s,t)=>spectrum(s),.58)
   const x=4*q-2,h=r*q
   cycle([[x,0,-1.08],[x,h,-1.08],[x,h,-1.08+h],[x,0,-1.08+h]],gold,3.5)
   note([x,h,-1.08+h],'(nx)²',gold);say('‖f‖₂² ≈ '+fix(n*n/3));break
  }
  case 'abstract-algebra':{
   const m=n+2,v=graph(m,2,-.41),w=v.map((_,i)=>rim(2,T*(i+q)/m+PI/2,.32))
   cycle(v,lilac);poly(w,mint,.27);cycle(w,mint,3);w.forEach((a,i)=>{edge([0,0,.32],a,ice,1.3);ball(a,i?.09:.17,i?mint:gold)})
   edge(v[0],w[0],gold,3);note(w[0],'R',gold);pitch=1;say('360° / '+m+' ≈ '+fix(360/m)+'°');break
  }
  case 'galois-theory':{
   const L=2.43/(n+sqrt(2)),x=n*L-1.18
   edge([-2.7,0,0],[2.7,0,0],ice,2)
   const r=sqrt(2)*L
   curve(s=>[x+r*cos(s*PI),0,r*sin(s*PI)],mint,3)
   for(let i of [-1,1]){let a=i<0?PI*q:PI*(1-q);ball([x+r*cos(a),0,i*r*sin(a)],.14,i<0?mint:gold)}
   note([x+r,0,0],'n+√2',mint);note([x-r,0,0],'n−√2',gold);say('u·σ(u) = '+(n*n-2));break
  }
  case 'representation-theory':{
   const size=4.7/(n+1)
   loop(n+1,i=>{const x=i*size-2.35+size/2;box(x-.4*size,-.47,-.06,.8*size,.94,.12,ice,.68)
    const z=i?1.29:1.29*(1-2*q);stamp([x,0,0],[x,0,z],i?mint:pink)})
   say('χ(g) = −1 + '+n+' = '+(n-1));break
  }
  case 'lie-groups':{
   disc(1.86,0,blue,.27);axes()
   const P=rim(1.86,phase)
   arrow(O,P,mint,3);stamp(P,[P[0]-1.36*sin(phase),P[1]+1.36*cos(phase),0],gold)
   circle(.6,.03,pink,2.7,phase);note(P,'R(t)',mint)
   say('y′(t) ≈ '+fix(n*cos(phase))+'   ·   y′(0) = '+n);pitch=.94;break
  }
  case 'number-theory':{
   const f=i=>rim(1.47,i*T*.167,-1.55+3.1*i/n)
   loop(n+1,i=>{if(i)edge(f(i-1),f(i),mint,3);ball(f(i),i===count(n+1)?.24:.16,i===count(n+1)?gold:colors[i%7])})
   note(f(count(n+1)),String(2**count(n+1)),gold);say('2⁰, …, 2^'+n+'   ·   '+(n+1));break
  }
  case 'point-set-topology':{
   const d=1.25
   mesh((s,t)=>[(2*s-1)*mix(d,d*2,t),t*2-1,2*t-1],14,3,(s,t)=>spectrum(t),.42)
   for(let i of [0,1]){
    const f=t=>[(2*t-1)*(1+i)*d,2*i-1,2*i-1]
    edge(f(0),f(1),i?mint:pink,3);ball(f(.01+.98*q),.115,gold)
    for(const j of [0,1]){const [x,y,z]=f(j);curve(a=>[x+.096*cos(T*a),y,z+.096*sin(T*a)],white,2,18);ball(f(j),.075,'#0a1b30')}
    note(f(.5),i?'(0, n)':'(0, n/2)',i?mint:pink)
   }
   say('f(x) = 2x   ·   n/2 = '+n/2);break
  }
  case 'fundamental-group':{
   mesh((i,j)=>rim(1.27,T*i,3.6*j-1.8),26,6,()=>blue,.16)
   const f=t=>rim(1.34,T*n*t,2.8*t-1.8),g=t=>rim(1.34,-2*T*t,1+.8*t)
   curve(f,mint,2.5,30*n);curve(g,pink,3,63)
   edge(g(1),f(0),white,2);const l=p*(n+3);ball(l<=n?f(l/n):l<=n+2?g((l-n)/2):lerp(g(1),f(0),l-n-2),.16,gold)
   say('+'+n+' − 2 = '+(n-2));pitch=.31;break
  }
  case 'differential-geometry':{
   const r=1.05+n*.094,a=phase
   circle(r,0,mint,3);circle(r,-.38,blue)
   mesh((s,t)=>rim(r,T*s,-.38*t),40,1,()=>mint,.4)
   const P=rim(r,a)
   edge(O,P,white,1.7);stamp(P,[P[0]-1.22*sin(a),P[1]+1.22*cos(a),0],gold)
   stamp(P,rim(r-.96/r,a),pink);note(O,'r = '+n);pitch=.93;say('κ = '+fix(1/n));break
  }
  case 'smooth-manifolds':{
   orb(1.52,.45)
   const a=phase,b=.71,P=rim(1.52*cos(b),a,1.52*sin(b))
   const f=(s,t)=>[P[0]-s*sin(a)-t*sin(b)*cos(a),P[1]+s*cos(a)-t*sin(b)*sin(a),P[2]+t*cos(b)]
   mesh((u,v)=>f(2*u-1,2*v-1),6,6,()=>gold,.49)
   edge(O,P,white,2);ball(P,.12,pink);arrow(P,f(1.18,0),gold);arrow(P,f(0,1.18),mint)
   say('S² ⊂ ℝ³   ·   dim TₚS² = 2');break
  }
  case 'algebraic-geometry':{
   const f=t=>[3.7*t*t-1.85,0,1.86*t**3]
   for(const i of [-1,1]){curve(t=>f(i*t),i>0?mint:lilac);const a=f(i*(.03+.95*q));ball(a,.11,i>0?gold:pink)}
   const s=.03+.95*q,v=f(s),g=1.86*3*s/(3.7*2)
   edge([v[0]-.84,0,v[2]-.84*g],[v[0]+.84,0,v[2]+.84*g],gold,3)
   note(f(0),'(0,0)');say('x = t²  ·  y = t³  ·  dy/dx = 3t/2');yaw=-.48;pitch=.33;break
  }
  case 'classical-geometry':{
   const K=4.5/max(n,3),u=K*2/3
   for(let i=0;i<2;i++){
    const s=i?n:2,y=i?1.2:-1.2,x=-1.9,h=s*1.5*u
    const A=[x,y,z0],B=[x+s*u,y,z0],C=[x,y,z0+h]
    poly([A,B,C],i?mint:lilac,.33);edge(A,B,gold,4);edge(B,C,white,1.6);ball(lerp(C,B,q),.092,gold)
    box(x-.08,y-.08,z0,.16,.16,h,i?mint:lilac);note(C,'h = '+1.5*s)
   }say('h₂ / '+n+' = 3/2');break
  }
  case 'combinatorics':case 'networks':case 'algebraic-combinatorics':{
   const net=slug==='networks',walk=slug==='algebraic-combinatorics'
   if(net){
    const vs=range(2*n,i=>rim(2,T*i/(2*n),i%2?.61:-.61))
    loop(2*n,i=>{const a=vs[i],b=vs[(i+1)%(2*n)]
     if(n===1)curve(t=>[1.25*(i?1:-1)*sin(PI*t),0,0].map((k,j)=>lerp(a,b,t)[j]+(j===1?k:0)),mint,2)
     else edge(a,b,mint,2)
     if(i<n)edge(a,vs[i+n],lilac,2);ball(a,.126,i===count(2*n)?gold:ice)})
    say('Σ deg = '+(6*n)+'   ·   E = '+3*n)
   }else{
    const vs=graph(n+1,2.14),pairs=[]
    for(let i=0;i<=n;i++)for(let j=0;j<i;j++){pairs.push([vs[i],vs[j]]);edge(vs[i],vs[j],ice,1.5,.54)}
    vs.forEach((v,i)=>ball(v,.135,i===0?mint:lilac))
    const [a,b]=walk?[vs[0],vs[count(n)+1]]:pairs[count(pairs.length)]
    const f=t=>[...lerp(a,b,t).slice(0,2),1.13*sin(t*PI)]
    curve(f,gold,3);ball(f(walk?1-abs(p*2-1):.5),.13,gold)
    say(walk?'(A²)₁₁ = '+n:'C('+(n+1)+', 2) = '+pairs.length)
   }pitch=.86;break
  }
  case 'algorithm-analysis':{
   const h=3.25/n,j=count(n+1)
   loop(n+1,i=>{const x=4.9*2**(-i)
    box(-x/2,-.74,1.55-h*i,max(x,.018),1.48,h*.61,i===j?gold:spectrum(i/n))
   })
   note([0,0,1.55-h*j],String(2**(n-j)),gold)
   say('2^'+n+' ÷ 2^'+j+' = '+2**(n-j));pitch=.28;break
  }
  case 'computation':{
   const vs=graph(3,1.75)
   cycle(vs,ice,3);loop(3,i=>{const a=vs[i],b=vs[(i+1)%3];arrow(a,lerp(a,b,.67),white)
    ball(a,.32,i===n%3?mint:lilac);note(a,'q = '+i)})
   const v=p*n,j=Math.floor(v),a=lerp(vs[j%3],vs[(j+1)%3],v-j)
   a[2]=.42+.8*sin((v-j)*PI);ball(a,.19,gold);say(n+' mod 3 = '+n%3);pitch=.9;break
  }
  case 'data-science':{
   const a=sqrt(n+1),r=2.2/a
   loop(48,i=>{const k=.89*sqrt((i%12+1)/12),x=k*2.2*cos(i*2.4),y=k*r*sin(i*2.4)
    const d=x*cos(phase)+y*sin(phase),v=[x,y,0],proj=[d*cos(phase),d*sin(phase),0]
    edge(v,proj,ice,1,.38);ball(v,.064,colors[i%4])})
   curve(t=>[2.2*cos(T*t),r*sin(T*t),0],mint,1.6)
   edge(rim(2.42,phase),rim(2.42,phase+PI),gold,3.5)
   pitch=1; say('PC₁ = '+fix((n+1)/(n+2)*100)+'%');break
  }
  /*SCIENCE_CASES*/
  default: throw Error('Unknown model '+slug)
  }
  return {parts,notes,result,yaw,pitch}
 }
 function paint(canvas,m,view={},mini=false){
  const ctx=canvas.getContext('2d',{alpha:false}),w=canvas.width,h=canvas.height
  if(!ctx||!w||!h)return
  const yaw=view.yaw??m.yaw,pitch=view.pitch??m.pitch
  const A=cos(yaw),B=sin(yaw),C=cos(pitch),D=sin(pitch)
  function project([x,y,z]){const d=x*B+y*A;return [x*A-y*B,-d*D-z*C,-d*C+z*D]}
  let left=0,right=0,top=0,bottom=0
  const ordered=m.parts.map(o=>{
   const vs=o.pts.map(project)
   let depth=0
   for(const [x,y,d] of vs){depth+=d;const r=o.kind==='ball'?o.w:0;left=min(left,x-r);right=max(right,x+r);top=min(top,y-r);bottom=max(bottom,y+r)}
   return {...o,vs,depth:depth/vs.length+(o.kind==='edge'?.025:o.kind==='ball'?.065:o.kind==='tip'?.12:0)}
  })
  const scale=min(w*.84/max(4.8,right-left),h*(mini?.8:.74)/max(3.45,bottom-top)),cx=w/2-(left+right)*scale/2,cy=h*.5-(top+bottom)*scale/2
  const pixel=min(w/490,h/320),at=([x,y])=>[cx+x*scale,cy+y*scale]
  const grad=ctx.createRadialGradient(w*.49,h*.43,0,w*.5,h*.47,w*.69)
  grad.addColorStop(0,'#183957');grad.addColorStop(.55,'#0a2039');grad.addColorStop(1,'#050e21')
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)
  ctx.lineCap='round';ctx.lineJoin='round'
  function path(vs){ctx.beginPath();vs.forEach((v,i)=>{const [x,y]=at(v);if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)})}
  // Low contrast reference floor, kept behind the mathematical object.
  for(let i=-10;i<=10;i++)for(let j=0;j<2;j++){
   path([-6,6].map(a=>project(j?[a,i*.58,-1.42]:[i*.58,a,-1.42])))
   ctx.strokeStyle=i===0?'#436f935e':'#6eabdb23';ctx.lineWidth=pixel;ctx.stroke()
  }
  ordered.sort((a,b)=>a.depth-b.depth)
  for(const o of ordered){
   const {kind,vs,c,alpha}=o
   ctx.globalAlpha=alpha
   if(kind==='poly'){
    path(vs);ctx.closePath();ctx.fillStyle=c;ctx.fill()
    if(o.w){ctx.lineWidth=pixel*o.w;ctx.globalAlpha=.32;ctx.strokeStyle=white;ctx.stroke()}
   }else if(kind==='edge'){
    path(vs);ctx.strokeStyle=c;ctx.lineWidth=pixel*o.w;ctx.stroke()
    if(o.w>=2.6&&!mini){ctx.globalAlpha=.095;ctx.lineWidth=pixel*o.w*3;ctx.stroke()}
   }else if(kind==='ball'){
    const [x,y]=at(vs[0]),r=o.w*scale
    const g=ctx.createRadialGradient(x-r*.3,y-r*.42,0,x,y,r)
    g.addColorStop(0,white);g.addColorStop(.35,c);g.addColorStop(.82,rgb(c,.7));g.addColorStop(1,rgb(c,.42))
    ctx.beginPath();ctx.arc(x,y,r,0,T);ctx.fillStyle=g;ctx.fill()
    ctx.strokeStyle=c;ctx.lineWidth=pixel*.85;ctx.stroke()
   }else{
    const [x,y]=at(vs[1]),[a,b]=at(vs[0]),r=pixel*o.w*4,angle=atan2(y-b,x-a)
    ctx.beginPath();ctx.moveTo(x,y)
    for(const t of [angle+.42,angle-.42])ctx.lineTo(x-r*cos(t),y-r*sin(t))
    ctx.closePath();ctx.fillStyle=c;ctx.fill()
   }
  }
  ctx.globalAlpha=1
  if(!mini){
   const badges=[],px=max(pixel*14,min(w/23,pixel*19))
   ctx.font='600 '+px+'px system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle'
   for(const [v,label,color] of m.notes){
    const [sx,sy]=at(project(v)),tw=ctx.measureText(label).width+px*1.2,th=px*1.64
    let x=clamp(sx,tw/2+3,w-tw/2-3),y
    for(const offset of [-1.58,1.65,-3.45,3.45]){
     y=clamp(sy+px*offset,th/2+3,h-th/2-3)
     if(!badges.some(b=>abs(b[0]-x)<(tw+b[2])/2+4&&abs(b[1]-y)<th+2))break
    }
    badges.push([x,y,tw]);ctx.fillStyle='#061326ed';ctx.strokeStyle=color;ctx.lineWidth=1*pixel
    ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x-tw/2,y-th/2,tw,th,th*.28);else ctx.rect(x-tw/2,y-th/2,tw,th)
    ctx.fill();ctx.stroke();ctx.fillStyle=color;ctx.fillText(label,x,y)
   }
  }
 }
 function initial(slug){
  if(slug==='implicit-differentiation')return atan2(4,3)/T
  if(['eigenvalues','jacobians','representation-theory','numerical-linear-algebra','singular-values','diagonalization','abstract-algebra'].includes(slug))return 1
  return .62
 }
 function thumbnail(el,u){
  const slug=u.id.split('/').pop()
  paint(el,model(slug,3,initial(slug)),{},true)
 }
 function setup(panel,u,input){
  const el=$('.umStudio',panel),slug=u.id.split('/').pop(),tip=t(...(u.tip||tips[slug])),isCircle=slug==='implicit-differentiation'
  const q=s=>$(s,el)
  el.innerHTML='<div class="usHead"><span>◈　3D</span><span>'+t('Drag to rotate','អូសដើម្បីបង្វិល')+' ↔</span></div><canvas width="840" height="560" role="img" tabindex="0" aria-label="'+esc(name(u.row)+' · '+tip)+'"></canvas><div class="usFoot"><output></output><p>'+esc(tip)+'</p><div class="usRow"><button class="usPlay" type="button"></button><label><span>'+t('Motion','ចលនា')+'</span><input aria-label="'+t('Animation position','ទីតាំងចលនា')+'" type="range" min="0" max="1000" step="1"></label><button class="usReset" type="button">'+t('Reset','កំណត់ឡើងវិញ')+'</button></div><div class="usRow usCamera"><button aria-label="'+t('Rotate left','បង្វិលឆ្វេង')+'">↶</button><button aria-label="'+t('Rotate right','បង្វិលស្ដាំ')+'">↷</button><button>'+t('Top','ពីលើ')+'</button><button>'+t('Front','ពីមុខ')+'</button><button class="usZoom">'+t('Enlarge','ពង្រីក')+'</button></div><div class="usInputs"></div></div>'
  const canvas=q('canvas'),play=q('.usPlay'),scrub=q('.usRow input'),out=q('output'),value=q('.usInputs')
  const slider='<input type="range" min="1" max="12" value="3" aria-label="'+t('Worked example n','ឧទាហរណ៍ n')+'">'
  if(isCircle)value.innerHTML='<div class="usPoints">'+['(3, 4)','(5, 0)','(0, 5)','(3, −4)'].map(x=>'<button>'+x+'</button>').join('')+'</div>'
  else value.innerHTML='<label><b>n = 3</b>'+slider+'</label><small></small>'
  let n=3,p=initial(slug),view={},data,frame=0,playing=false,prev=0,held=null,visible=true,disconnected=false
  function draw(rebuild=true){
   if(rebuild)data=model(slug,n,p)
   paint(canvas,data,view)
   if(out.textContent!==data.result)out.textContent=data.result
   scrub.value=Math.round(p*1000)
   if(!isCircle){
    const a=(u.science?(km?u.paramKh:u.paramEn)+' · ':'')+'n = '+n,b=t('Example answer','ចម្លើយឧទាហរណ៍')+' ≈ '+fmt(u.fn(n))
    if(q('.usInputs b').textContent!==a)q('.usInputs b').textContent=a
    if(q('.usInputs small').textContent!==b)q('.usInputs small').textContent=b
    q('.usInputs input').value=n
   }
  }
  function label(){play.textContent=playing?t('Ⅱ Pause','Ⅱ ផ្អាក'):t('▶ Play','▶ លេង');play.setAttribute('aria-pressed',String(playing))}
  function stop(){playing=false;cancelAnimationFrame(frame);prev=0;label()}
  function tick(now){
   if(!playing||disconnected||!panel.isConnected||!visible||document.hidden){stop();return}
   if(!prev)prev=now
   if(now-prev>=40){p+=min(now-prev,120)/(slug==='algorithm-analysis'||slug==='computation'||slug==='fundamental-group'?10500:7400);prev=now
    if(p>=1){p=1;stop()}
    draw()
   }
   if(playing)frame=requestAnimationFrame(tick)
  }
  play.onclick=()=>{if(playing)return stop();if(p>.99)p=0;playing=true;label();frame=requestAnimationFrame(tick)}
  scrub.oninput=()=>{stop();p=+scrub.value/1000;draw()}
  function move(da,db){view.yaw=(view.yaw??data.yaw)+da;view.pitch=clamp((view.pitch??data.pitch)+db,-1.49,PI/2);draw(false)}
  canvas.onpointerdown=e=>{held=[e.pointerId,e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(held&&held[0]===e.pointerId){move((e.clientX-held[1])*.012,(e.clientY-held[2])*.01);held=[e.pointerId,e.clientX,e.clientY]}}
  canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=()=>{held=null}
  canvas.onkeydown=e=>{const v={ArrowRight:[.16,0],ArrowLeft:[-.16,0],ArrowUp:[0,.14],ArrowDown:[0,-.14]}[e.key];if(v){e.preventDefault();move(...v)}}
  const camera=all('.usCamera button',el)
  camera[0].onclick=()=>move(-.32,0);camera[1].onclick=()=>move(.32,0)
  camera[2].onclick=()=>{view={yaw:0,pitch:PI/2};draw(false)}
  camera[3].onclick=()=>{view={yaw:0,pitch:0};draw(false)}
  camera[4].onclick=()=>{const large=panel.classList.toggle('usWide');canvas.height=large&&el.clientWidth<620?780:560;canvas.style.aspectRatio='840/'+canvas.height;draw(false);camera[4].textContent=large?t('Smaller','បង្រួម'):t('Enlarge','ពង្រីក');el.scrollIntoView({block:'center'})}
  q('.usReset').onclick=()=>{stop();p=initial(slug);view={};input.value=3;input.oninput();draw()}
  if(isCircle)all('.usPoints button',el).forEach((b,i)=>b.onclick=()=>{stop();p=[initial(slug),0,.25,1-initial(slug)][i];draw()})
  else q('.usInputs input').oninput=e=>{input.value=e.target.value;input.oninput()}
  const observer=typeof IntersectionObserver==='function'?new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(!visible&&playing)stop()}):null
  observer?.observe(el)
  panel.dispose=()=>{disconnected=true;cancelAnimationFrame(frame);observer?.disconnect()}
  label();draw()
  return next=>{if(next!==n){n=next;draw()}}
 }
 return {model,paint,setup,thumbnail,tips,initial}
})()
