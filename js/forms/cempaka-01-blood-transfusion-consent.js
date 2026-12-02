/* BORANG PERSETUJUAN PEMINDAHAN DARAH ATAU KOMPONEN DARAH   BTS/TC/2/2016 - A4 portrait */
(function () {
  const F = NFHPD.F;
  const sig = (label, extra = '') => `<div class="cs-sig"><div class="cs-sigline">${extra}</div><div>${label}</div></div>`;

  function render() {
    return F.page(`
      <div class="r">BTS/TC/2/2016</div>
      <h1 class="c cs-title">Borang Persetujuan Pemindahan<br>Darah Atau Komponen Darah</h1>

      <div class="cs-block">
        <div class="flex">
          <div class="ln-row grow"><span class="ln-l">Nama Pesakit:</span>${F.in({ c: 'grow', pt: 'name' })}</div>
          <div class="ln-row" style="width:60mm"><span class="ln-l">Tarikh:</span>${F.date({ c: 'grow' })}</div>
        </div>
        <div class="flex">
          <div class="grow"></div>
          <div class="ln-row" style="width:60mm"><span class="ln-l">Umur:</span>${F.in({ c: 'grow', pt: 'age' })}</div>
        </div>
        <div class="flex">
          <div class="ln-row grow"><span class="ln-l">No. Kad Pengenalan.:</span></div>
          <div class="ln-row" style="width:80mm;justify-content:flex-end"><span class="ln-l">Jantina:</span>
            ${F.cb('Lelaki', { pt: 'sex', v: 'M' })}${F.cb('Perempuan', { pt: 'sex', v: 'F' })}</div>
        </div>
        <div style="margin:1mm 0 4mm">${F.boxes(12, { pt: 'ic', inputmode: 'numeric' })}</div>
        <div class="ln-row"><span class="ln-l">Alamat:</span>${F.in({ c: 'grow', pt: 'addr' })}</div>
        ${F.in({ c: 'fw' })}
        <div class="ln-row"><span class="ln-l">Pengamal Perubatan Yang Merawat: Dr.</span>${F.in({ c: 'grow' })}</div>
        <div class="ln-row"><span class="ln-l">No. Kad Pengenalan:</span>${F.in({ c: 'grow' })}</div>
      </div>

      <p class="cs-p">Saya, seperti nama tersebut di atas/ ibu bapa/ penjaga/ suami/ isteri/ saudara kepada pesakit seperti nama di atas*, telah dimaklumkan bahawa pesakit memerlukan pemindahan darah atau komponen darah. Pengamal Perubatan yang merawat telah memberi penjelasan kepada saya tentang risiko dan kebaikan pemindahan darah dan saya berpuas hati dengan semua jawapan yang diberikan kepada soalan-soalan yang saya kemukakan. Saya faham dan sedar, meskipun darah atau komponen darah itu telah menjalani ujian saringan untuk HIV, Hepatitis B, Hepatitis C dan Sifilis mengikut standard yang telah ditetapkan, namun risiko jangkitan penyakit menerusi pemindahan darah masih boleh berlaku. Saya juga faham dan sedar bahawa komplikasi pemindahan darah yang lain yang tidak dapat dielakkan juga mungkin berlaku.</p>
      <p class="cs-p">Saya benar-benar faham kenyataan di atas dan saya bersetuju untuk menerima pemindahan darah atau komponen darah.</p>

      <div class="flex start cs-sigs">
        ${sig('Tanda tangan pesakit / ibu bapa/ penjaga/<br>suami/ isteri/ saudara terdekat.*')}
        ${sig('Tandatangan Pengamal<br>Perubatan yang merawat')}
      </div>

      <div class="ln-row" style="margin-top:3mm"><span class="ln-l">Nama ibu bapa/ penjaga/ suami/ isteri/ saudara terdekat**:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row"><span class="ln-l">No. Kad Pengenalan:</span>${F.in({ c: 'grow' })}</div>

      <p class="cs-p" style="margin-top:3mm">Saya memperakui makluman di atas telah diterangkan kepada pesakit/ ibu bapa/ penjaga/ suami/ isteri/ saudara terdekat yang tanda tangannya tertera di atas. Pada hemah saya penama yang dirujuk telah memahami kandungan borang ini dan telah bersetuju untuk menerima pemindahan darah atau komponen darah secara sukarela.</p>

      <div class="cs-sigs">${sig('Tandatangan saksi')}</div>
      <div class="ln-row"><span class="ln-l">Nama saksi:</span>${F.in({ c: 'grow' })}</div>
      <div class="ln-row" style="margin-top:3mm"><span class="ln-l">No. Kad Pengenalan saksi:</span>${F.in({ c: 'grow' })}</div>

      <div class="xs" style="margin-top:4mm">* potong yang tidak berkaitan<br>**jika perlu</div>`);
  }

  NFHPD.register({
    id: 'cempaka-blood-transfusion-consent', folder: 'cempaka', order: 1,
    name: 'BORANG PERSETUJUAN PEMINDAHAN DARAH ATAU KOMPONEN DARAH', icon: 'droplet',
    code: 'BTS/TC/2/2016', orient: 'portrait', render
  });
})();
