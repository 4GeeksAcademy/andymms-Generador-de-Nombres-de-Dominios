  let pronoun = ['the', 'our', 'a'];
  let adj = ['great', 'big', 'swift'];
  let noun = ['jogger', 'racoon', 'lizard'];
  let ext = ['.com', '.net', '.io'];
  let extHacks = {
    'er' : '.er',
    'on' : '.on',
  };

  let AllDomains = [];

  for (let p = 0; p < pronoun.length; p++) {
    let currentP = pronoun[p];
    
    for (let a = 0; a < adj.length; a++) {
      let currentA = adj[a];

      for (let n = 0; n < noun.length; n++) {
        let currentN= noun[n];
        let domain = currentP + currentA + currentN;

        for (let e = 0; e < ext.length; e++) {
          let currentE = ext[e];
          let domain = currentP + currentA + currentN + currentE;
          AllDomains.push(domain);
        }

        for (let end in extHacks) {
            if (currentN.endsWith(end)) {
              let ExtPart = extHacks[end]
              let cutdomain = domain.slice(0, domain.length - 2)

              let hackedDomain = cutdomain + ExtPart;
              AllDomains.push(hackedDomain);

            }
        }

      }
      
    }

  }

  console.log(AllDomains);
