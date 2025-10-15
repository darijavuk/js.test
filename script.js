/**
 
[]
{}
''
$
`

 */


(function() {
      const input = document.getElementById('search'); /** input */
      const results = document.getElementById('results');
      const message = document.getElementById('message');
      const loader = document.getElementById('loader');
      let timer;

      input.addEventListener('input', function() {
        clearTimeout(timer);
        const term = input.value.trim();

        if (!term) {
          results.innerHTML = '';
          message.textContent = 'Please type song to search.';
          return;
        }

        timer = setTimeout(function() {
          loader.style.display = 'block';
          message.textContent = '';
          results.innerHTML = '';

          fetch('https://itunes.apple.com/search?term=' + encodeURIComponent(term) + '&entity=song')
            .then(response => response.json())
            .then(data => {
              loader.style.display = 'none';

              if (data.results.length === 0) {
                message.textContent = 'No results found. Try another keyword.';
              } else {
                data.results.forEach(item => {
                  const li = document.createElement('li');
                  li.textContent = item.trackName + ' — ' + item.artistName;
                  results.appendChild(li);
                });
              }
            })

            .catch(() => {
              loader.style.display = 'none';
              message.textContent = 'Error fetching data. Please try again later.';
            });
        }, 500);
      });

    })();