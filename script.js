let menu = document.querySelector('#menu');
let close = document.querySelector('#close');

menu.addEventListener('click', function() {
  console.log('u clicked');
  document.querySelector('#mm').classList.toggle('hidden');
});

close.addEventListener('click', function() {
  document.querySelector('#mm').classList.toggle('hidden');
});


const initialTranslateLTR = -200 
const initialTranslateRTL = 20 
// ✅ Intersection Observer setup (same as your screenshot) 
function setUpObserver(element, isLTR, speed) 
{ const checkIfVisible = new IntersectionObserver((entries) => { const observeKrRhaH = entries[0].isIntersecting;
   if(observeKrRhaH)
    { 
      window.addEventListener('scroll',scrollHandler ) } 
   else{
     window.removeEventListener('scroll',scrollHandler );
     }
   }); checkIfVisible.observe(element); 
   function scrollHandler(){
     const translateX = (window.innerHeight - element.getBoundingClientRect().top)*speed 
    let totalTranslate = 0; 
    if(isLTR)
      { totalTranslate = translateX + initialTranslateLTR; 

      } else{ totalTranslate = -(translateX + initialTranslateRTL); } 
      element.style.transform=`translateX(${totalTranslate}px)`; 
    } }
     const line1 = document.getElementById('line1');
      const line2 = document.getElementById('line2');
       const line3 = document.getElementById('line3');

       setUpObserver(line1, true, 0.3);
      setUpObserver(line2, false, 0.4);
      setUpObserver(line3, true, 0.5);

let companyKoScroolKaro = (element,Ltr,speed)=>{
  const KyaScreenMeEnterKiya = new IntersectionObserver((KaraKiNahi)=>{
    let ab = KaraKiNahi[0].isIntersecting;

    if(ab){
      document.addEventListener('scroll',calculateScroll)
    }
    else{
      document.removeEventListener('scroll',calculateScroll)
    }
  })

  KyaScreenMeEnterKiya.observe(element);      //    Us element ko observe karo buildin Function se 

  function calculateScroll(){

    let Transl = (window.innerHeight -  element.getBoundingClientRect().top)*speed;
    
          let totTrans = 0;
          
          if(Ltr){
           totTrans= Transl+100;
      }  else{
           totTrans= -(Transl+100);
      }

    element.style.transform = `translateX(${totTrans}px)`
  }
   
}
let comN = document.querySelector('#comN');
setUpObserver(comN,false,0.30);

// const box = document.querySelector('.box');

// const observer = new IntersectionObserver((entries) => {
//   if (entries[0].isIntersecting) {
//     console.log('Box is visible!');
//   } else {
//     console.log('Box went out of view!');
//   }
// });

// observer.observe(box);
// This just logs when .box enters or leaves the viewport — that’s it.


// This line moves the element left or right on the screen using CSS transformation.

// element.style.transform → directly changes the element’s inline CSS.

// translateX(${totalTranslate}px) → moves the element horizontally by the given number of pixels.

// So for example:

// element.style.transform = 'translateX(100px)';


// means → move the element 100px to the right
// and

// element.style.transform = 'translateX(-100px)';


// means → move it 100px to the left

// ⚙️ Why it’s used here

// In your code, this line runs inside scrollHandler(), which updates when you scroll.

// const translateX = (window.innerHeight - element.getBoundingClientRect().top) * speed;


// This calculates how far the element is from the top of the screen.
// Then it multiplies by a speed value, so movement looks smooth or slower/faster.

// Finally:

// element.style.transform = `translateX(${totalTranslate}px)`;


// applies that movement — so as you scroll, the element slides left or right depending on whether it’s LTR (left-to-right) or RTL (right-to-left).

// 🎬 In simple words

// That line is what creates the scroll animation —
// it visually moves each line (line1, line2, line3) across the screen as you scroll down the page.

// Without that one line, the whole animation part would not show —
// you’d just have an observer running but nothing moving.


const images = document.querySelectorAll('img.h-12');
const companyLogos = [
  { name: "ClickUp", logo: "https://seeklogo.com/images/C/clickup-black-logo-71CD0C462C-seeklogo.com.png" },
  { name: "Slack", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" },
  { name: "Notion", logo: "https://seeklogo.com/images/N/notion-app-logo-009B1538E8-seeklogo.com.png" },
  { name: "Trello", logo: "https://tse2.mm.bing.net/th/id/OIP.XrGVljajcLZhvJGUD-Sc7gHaE7?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name: "Asana", logo: "https://logos-world.net/wp-content/uploads/2021/02/Asana-Logo.png" },
  { name: "Figma", logo: "https://www.pngall.com/wp-content/uploads/13/Figma-Logo-PNG-File.png" },
  { name: "Adobe", logo: "https://logos-world.net/wp-content/uploads/2020/06/Adobe-Logo.png" },
  { name: "Canva", logo: "https://freelogopng.com/images/all_img/1656733807canva-icon-png.png" },
  { name: "Dropbox", logo: "https://logos-world.net/wp-content/uploads/2020/10/Dropbox-Logo.png" },
  { name: "Zoom", logo: "https://www.pngarts.com/files/7/Zoom-Logo-PNG-Image.png" },
  { name: "Microsoft", logo: "https://logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png" },
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg" },
  { name: "Twitter", logo: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg" },
  { name: "LinkedIn", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" },
  { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg" },
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "YouTube", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" },
  { name: "HCL", logo: "https://logos-world.net/wp-content/uploads/2022/07/HCL-Technologies-Symbol.png" },
  { name: "Accenture", logo: "https://logos-world.net/wp-content/uploads/2020/06/Accenture-Symbol.png" },
  { name: "Capgemini", logo: "https://logos-world.net/wp-content/uploads/2022/06/Capgemini-Logo.jpg" },
  { name: "Deloitte", logo: "https://logos-world.net/wp-content/uploads/2021/08/Deloitte-Emblem.png" },
  { name: "EY", logo: "https://brandslogos.com/wp-content/uploads/images/large/ey-logo.png" },
  { name: "KPMG", logo: "https://cdn.freebiesupply.com/logos/large/2x/kpmg-1-logo-png-transparent.png" },
  { name: "PwC", logo: "https://logos-world.net/wp-content/uploads/2022/01/PwC-PricewaterhouseCoopers-Logo.png" },
  { name: "Zoho", logo: "https://download.logo.wine/logo/Zoho_Corporation/Zoho_Corporation-Logo.wine.png" },
  { name: "Freshworks", logo: "https://website-assets-fw.freshworks.com/attachments/clsk8wumv00iwsxoa9ipf4r1n-freshworks-logo-for-web.full.png" },
  { name: "HubSpot", logo: "https://cdn.freebiesupply.com/logos/large/2x/hubspot-logo-png-transparent.png" },
  { name: "Oracle", logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg" },
  { name: "IBM", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg" },
  { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Intel-logo.svg" },
  { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },
  { name: "Sony", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Sony_logo.svg" },
  { name: "LG", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2e/LG_logo_%282015%29.svg" },
  { name: "Nokia", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Nokia_logo.svg" },
  { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg" },
  { name: "SpaceX", logo: "https://upload.wikimedia.org/wikipedia/commons/d/de/SpaceX-Logo.svg" },
  { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
  { name: "Stripe", logo: "https://upload.wikimedia.org/wikipedia/commons/0/01/Stripe_Logo%2C_revised_2016.svg" },
  { name: "Shopify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Shopify_logo_2018.svg" },
  { name: "Walmart", logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg" },
  { name: "Target", logo: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Target_logo.svg" },
  { name: "IKEA", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8f/IKEA_logo.svg" },
  { name: "Nike", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg" },
  { name: "Adidas", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
  { name: "Reebok", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Reebok_logo.svg" },
  { name: "Puma", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/Puma_logo.svg" },
  { name: "Coca-Cola", logo: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Coca-Cola_logo.svg" },
  { name: "Pepsi", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a0/Pepsi_logo_2014.svg" }
];



images.forEach((image, idx) => {
  if (companyLogos[idx]) {
    image.src = companyLogos[idx].logo;
    image.nextElementSibling.textContent = companyLogos[idx].name; // update <p> text
  }
});



// let companyKoScroolKaro = (element,Ltr,speed)=>{
//   const KyaScreenMeEnterKiya = new IntersectionObserver((KaraKiNahi)=>{
//     let ab = KaraKiNahi[0].isIntersecting;

//     if(ab){
//       document.addEventListener('scroll',calculateScroll)
//     }
//     else{
//       document.removeEventListener('scroll',calculateScroll)
//     }
//   })

//   KyaScreenMeEnterKiya.observe(element);      //    Us element ko observe karo buildin Function se 

//   function calculateScroll(){

//     let Transl = (window.innerHeight -  element.getBoundingClientRect().top)*speed;
    
//           let totTrans = 0;
          
//           if(Ltr){
//            totTrans= Transl+100;
//       }  else{
//            totTrans= -(Transl+100);
//       }

//     element.style.transform = `translateX(${totTrans}px)`
//   }
   
// }
// let comN = document.querySelector('#comN');
// companyKoScroolKaro(comN,false,0.90);   