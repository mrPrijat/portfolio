// The résumé button appears only once resume.pdf has been uploaded
fetch('resume.pdf', { method: 'HEAD' })
  .then(function (response) {
    if (response.ok) document.getElementById('cv').hidden = false;
  })
  .catch(function () {});
