export const site = {
  name: 'Andrew L. Smith',
  title: 'Architect · Author · Former Pastor',
  email: 'andrewlowerysmith@gmail.com',
  tagline: 'Reflections that offer a different way of seeing things.',
  photo: '/images/andrew-smith.jpg',
  
  books: [
    {
      id: 'manna',
      title: 'Manna for the Journey',
      year: '2012',
      cover: '/images/manna-for-the-journey.jpg',
      featured: true,
      blurb: 'Many of Andrew’s writings present a perception that is a little off center, a different way of contemplating a thought or a verse. They are, in a way, reflections that are a little fractured and sometimes a little distorted. They provide for a different way of seeing things. Sometimes they generate consideration and enrichment of life, Scripture, and love.',
      buyLinks: [{name:'amazon',url:'https://www.amazon.com/Manna-Journey-Andrew-L-Smith-ebook/dp/B0792XH19F/ref=sr_1_1?crid=1PNFUHBMGN3ML&dib=eyJ2IjoiMSJ9.YxDpOOQQwj4d6yS2NCGTZQ.RCLmEcwCPUZ7CfDQLd-NRZjeT2oRfWWbB1hklg40XP4&dib_tag=se&keywords=Manna%2Bfor%2Bthe%2BJourney%2Bby%2BAndrew%2BSmith&qid=1796145628&s=digital-text&sprefix=manna%2Bfor%2Bthe%2Bjourney%2Bby%2Bandrew%2Bsmith%2B%2Cdigital-text%2C332&sr=1-1&th=1'}] // No links yet for this one, so it will hide the buttons
    },
    {
      id: 'responding-to-the-call',
      title: 'Responding to the Call',
      year: '2021',
      pages: '170',
      cover: '/images/responding-to-the-call.jpg',
      featured: false,
      blurb: 'A collection of stories exploring the many different ways God calls His servants to service.',
      buyLinks: [
        { name: 'WestBow Press', url: 'https://www.westbowpress.com/en/bookstore/bookdetails/813352-responding-to-the-call' }
      ]
    }
  ]
}

export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'book', label: 'The Book' }, // Since we're keeping the section id as "book", I'll keep the label as "The Book"
  { id: 'about', label: 'About Andrew' },
  { id: 'contact', label: 'Contact' }
]