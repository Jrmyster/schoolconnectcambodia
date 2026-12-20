function shot(n,t){
 return [n,t,n===21?.13*sin(t):n===0?.14:n===3?-.73+t*.17:n>=15?-.44+.136*t:-.53+.175*t,.11+.045*sin(t),n===0?.84+.045*t:n>=15?.93+.027*t:.94+.017*t,{mode:0,pale:t<2.3?6:t<3.6?8:10,gen:t<2.3?0:t<3.6?1:2}]
}
function age(ch,km=false){
 const [v,unit]=ch[0].split(' ')
 if(!unit)return km?'បច្ចុប្បន្ន':'Present day'
 return v+(km?{Ga:' ពាន់លានឆ្នាំមុន',Ma:' លានឆ្នាំមុន',ka:' ពាន់ឆ្នាំមុន'}:{Ga:' billion years ago',Ma:' million years ago',ka:',000 years ago'})[unit]
}
