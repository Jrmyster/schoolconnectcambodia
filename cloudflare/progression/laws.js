// Formulas for the interactive design samples. x and y are integer controls.
const laws=[
 ['2xy','2xy − 1',(x,y)=>2*x*y,(x,y)=>2*x*y-1,'Two floors. A gold marker identifies the position of a missing corner cube.'],
 ['x / y','x / (y + 1)',(x,y)=>x/y,(x,y)=>x/(y+1),'The second circuit includes one ohm of series resistance. Ideal meters.'],
 ['y × 2ˣ','(y − 1) × 2ˣ + 1',(x,y)=>y*2**x,(x,y)=>(y-1)*2**x+1,'In the comparison tree, one founder stays dormant from the start. Each sphere is a symbolic cell.'],
 ['xy','xy + x/2',(x,y)=>x*y,(x,y)=>x*y+x/2,'All loads act vertically on a horizontal beam. The second model includes a 1 N arm load at its center.'],
 ['x × 2ʸ','(x × 2ʸ) mod 16',(x,y)=>x*2**y,(x,y)=>x*2**y%16,'An unrestricted register versus a four-bit register. Gold bits beyond the separator would be lost.'],
 ['60x / y','60(x − 1) / y',(x,y)=>60*x/y,(x,y)=>60*(x-1)/y,'Synthetic signal only. The second counter misses one pulse in each observation window.'],
 ['2y − x','2y − x − 0.5',(x,y)=>2*y-x,(x,y)=>2*y-x-.5,'The path stands two steps high. Settlement lowers it by half a meter. Negative clearance means submerged.'],
 ['√(x³/y)','√(x³/y) × 1.1',(x,y)=>Math.sqrt(x**3/y),(x,y)=>1.1*Math.sqrt(x**3/y),'Circular orbit, negligible planet mass. The second clock reports 10% too much elapsed time. The lower track compares timing on that clock.'],
 ['xy','x(y − 1)',(x,y)=>x*y,(x,y)=>x*(y-1),'A fictional script editor excludes the last phrase for every speaker. Real Khmer register depends on context.'],
 ['x + 1','min(x + 1, y)',(x,y)=>x+1,(x,y)=>Math.min(x+1,y),'Start at claim A. The alternative removes rule y if present. Count claims reachable from A, including A.'],
 ['1900 + xy','1900 + xy + 2',(x,y)=>1900+x*y,(x,y)=>1902+x*y,'Each gallery spans y years. Compare a correct date with an archive shifted two years forward.'],
 ['yx(x − 1) / 2','yx(x − 1) / 2 + y − 1',(x,y)=>y*x*(x-1)/2,(x,y)=>y*x*(x-1)/2+y-1,'Groups are internally complete. The second graph adds one edge between each consecutive pair of groups.'],
 ['3(x + y) / x','4(x + y) / x',(x,y)=>3*(x+y)/x,(x,y)=>4*(x+y)/x,'The point light is x meters from the puppet. The screen is y meters farther. Compare 3 cm and 4 cm puppets. Height exaggerated.'],
 ['5xy','0.8 × 5xy',(x,y)=>5*x*y,(x,y)=>4*x*y,'Delivery in five minutes. Model B loses 20% in transit. One open gate serves each active row. Coral droplets mark the loss pathway in model B.'],
 ['24000 − 1000xy','23500 − 1000xy',(x,y)=>24000-1000*x*y,(x,y)=>23500-1000*x*y,'The second bill includes a 500 riel basket fee. Negative change indicates a shortfall.'],
 ['300xy','0.8 × 300xy',(x,y)=>300*x*y,(x,y)=>240*x*y,'Each panel has 300 W rated power. Compare ideal output with 80% conversion efficiency over equivalent sun hours.']
]
