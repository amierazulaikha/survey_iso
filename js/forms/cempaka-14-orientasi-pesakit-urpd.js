/* ORIENTASI PESAKIT UNIT RAWATAN PESAKIT DALAM   HPD/URPD/COP14/2025 - A4 portrait (3 pages) */
(function () {
  const F = NFHPD.F;

  function render() {
    const b = '0.8pt solid #000';
    const ynCells = () => `
      <td style="border:${b}; text-align:center; vertical-align:middle; padding:1mm">${F.in({ c: 'fw c', style: 'font-size:8.5pt' })}</td>
      <td style="border:${b}; text-align:center; vertical-align:middle; padding:1mm">${F.in({ c: 'fw c', style: 'font-size:8.5pt' })}</td>`;

    const colgroup = `
      <colgroup>
        <col style="width:6.5%">
        <col style="width:74.5%">
        <col style="width:9.5%">
        <col style="width:9.5%">
      </colgroup>`;

    const ulStyle = 'margin:0.8mm 0 0.8mm 0; padding-left:5.5mm; line-height:1.3';

    /* Grafik Skala Kesakitan & Skala Muka (Item 10) */
    const painScaleVisual = `
      <div class="flex" style="gap:3mm; margin:2mm 0 1mm 2mm; align-items:stretch">
        <!-- Skala Kesakitan 0-10 -->
        <div style="flex:1; border:1pt solid #6b3fa0; border-radius:4px; background:linear-gradient(90deg,#6b3fa0,#9b6bcc,#6b3fa0); padding:1.5mm 2mm; color:#fff">
          <div class="c" style="font-weight:bold; font-size:8.5pt; color:#ffeb3b; text-shadow:0.5pt 0.5pt 0 #000; letter-spacing:0.5px; margin-bottom:1mm">SKALA KESAKITAN</div>
          <div class="flex" style="align-items:center; justify-content:space-between; gap:1mm">
            <div class="c" style="width:12mm; font-size:5pt; line-height:1.1; font-weight:bold">
              <div style="width:6.5mm; height:8mm; margin:0 auto 0.5mm; background:#fff; border-radius:50%; color:#000; display:flex; align-items:center; justify-content:center; font-size:7pt">🙂</div>
              TIADA<br>KESAKITAN
            </div>
            <table style="flex:1; border-collapse:collapse; background:#ffeb3b; color:#000; font-weight:bold; font-size:8.5pt">
              <tr>
                ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                  .map((n) => `<td style="border:0.8pt solid #000; text-align:center; padding:1.2mm 0">${n}</td>`)
                  .join('')}
              </tr>
            </table>
            <div class="c" style="width:13mm; font-size:4.8pt; line-height:1.1; font-weight:bold">
              <div style="width:6.5mm; height:8mm; margin:0 auto 0.5mm; background:#fff; border-radius:50%; color:#000; display:flex; align-items:center; justify-content:center; font-size:7pt">😣</div>
              KESAKITAN YANG<br>AMAT SANGAT
            </div>
          </div>
          <div class="c" style="font-size:5pt; font-style:italic; margin-top:0.8mm">Adopted from IASP 2017</div>
        </div>

        <!-- Skala Muka 0, 2, 4, 6, 8, 10 -->
        <div style="flex:1; border:1pt solid #9b6bcc; border-radius:4px; background:linear-gradient(180deg,#e9def5,#d5c2eb); padding:1.5mm 2mm; color:#000">
          <div class="c" style="font-weight:bold; font-size:8.5pt; color:#ffeb3b; text-shadow:0.5pt 0.5pt 0 #000; letter-spacing:0.5px; margin-bottom:1mm">SKALA MUKA</div>
          <div class="flex" style="justify-content:space-around; align-items:flex-start; text-align:center">
            ${[
              { n: '0', f: '😊', sub: 'TIADA<br>KESAKITAN' },
              { n: '2', f: '🙂', sub: '' },
              { n: '4', f: '😐', sub: '' },
              { n: '6', f: '🙁', sub: '' },
              { n: '8', f: '😟', sub: '' },
              { n: '10', f: '😭', sub: 'KESAKITAN YANG<br>AMAT SANGAT' }
            ]
              .map(
                (item) => `
              <div style="width:16%">
                <div style="width:7mm; height:8.5mm; margin:0 auto; background:#fff; border:0.6pt solid #555; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:8.5pt">${item.f}</div>
                <div style="font-weight:bold; font-size:6.5pt; color:#4a237a; margin-top:0.4mm">${item.n}</div>
                ${item.sub ? `<div style="font-size:4.2pt; font-weight:bold; line-height:1.05; color:#ffeb3b; text-shadow:0.4pt 0.4pt 0 #000">${item.sub}</div>` : ''}
              </div>`
              )
              .join('')}
          </div>
          <div class="c" style="font-size:5pt; font-style:italic; color:#4a237a; margin-top:0.5mm">Adopted from IASP 2017</div>
        </div>
      </div>`;

    /* ================= MUKA SURAT 1 (Item 1 - 5) ================= */
    const page1 = F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <div class="r" style="color:#ff0000; font-weight:bold; font-size:8.5pt; margin-bottom:1mm">HPD/URPD/COP14/2025</div>
        <div class="c" style="font-size:9.5pt; margin-bottom:3.5mm">ORIENTASI PESAKIT UNIT RAWATAN PESAKIT DALAM</div>

        <div style="font-size:8.5pt; font-weight:bold; line-height:1.9; margin-bottom:2.5mm; width:96mm">
          <div class="ln-row"><span class="ln-l" style="min-width:28mm">Nama Pesakit</span><span class="ln-l">:</span>${F.in({ c: 'grow', pt: 'name', style: 'font-size:8.5pt' })}</div>
          <div class="ln-row"><span class="ln-l" style="min-width:28mm">No. Katil</span><span class="ln-l">:</span>${F.in({ c: 'grow', style: 'font-size:8.5pt' })}</div>
          <div class="ln-row"><span class="ln-l" style="min-width:28mm">Tarikh</span><span class="ln-l">:</span>${F.date({ c: 'grow', style: 'font-size:8.5pt' })}</div>
        </div>

        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7.6pt; line-height:1.28">
          ${colgroup}
          <thead>
            <tr>
              <th style="border:${b}; padding:1mm; text-align:center; font-weight:bold">BIL</th>
              <th style="border:${b}; padding:1mm; text-align:center; font-weight:bold">PERKARA</th>
              <th style="border:${b}; padding:1mm; text-align:center; font-weight:bold">YA</th>
              <th style="border:${b}; padding:1mm; text-align:center; font-weight:bold">TIDAK</th>
            </tr>
          </thead>
          <tbody>
            <!-- 1 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">1.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">PENJAGAAN / TANGGUNG JAWAB</div>
                <div>Semua pesakit yang dimasukkan ke wad adalah dibawah jagaan Pegawai Perubatan, Jururawat dan Pembantu Perawatan Kesihatan</div>
              </td>
              ${ynCells()}
            </tr>
            <!-- 2 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">2.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">KEPERLUAN PERIBADI</div>
                <ul style="${ulStyle}">
                  <li>Berus / Ubat gigi</li>
                  <li>Sabun mandi</li>
                  <li>Tuala mandi</li>
                  <li>Pinggan / cawan / sudu dan garfu</li>
                  <li>Sikat rambut</li>
                  <li>Flask air panas</li>
                  <li>Lain-lain jika perlu spt: peralatan bercukur / bedak / tuala kecil</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 3 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">3.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">PEMBERITAHUAN</div>
                <div>3.1 Pihak hospital tidak bertanggungjawab atas kehilangan, kecurian, kerosakan harta benda orang awam.</div>
                <div style="margin-top:1.5mm">3.2 Anda dinasihatkan supaya tidak membawa dan menyimpan wang yang banyak atau barang berharga semasa anda berada dalam wad.</div>
                <div style="margin-top:1.5mm; font-weight:bold">3.3 TIDAK DIBENARKAN MEMBAWA BARANG-BARANG BERHARGA SEPERTI :</div>
                <ul style="${ulStyle}">
                  <li>Wang tunai</li>
                  <li>Pakaian berjenama / bantal / kipas</li>
                  <li>Dokumen penting</li>
                  <li>Kunci peribadi / kunci kereta</li>
                  <li>TV, Radio, Talipon Bimbit, computer riba, peralatan alat electronic dan lain-lain.</li>
                  <li>Barang-barang tajam seperti gunting dan pisau</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 4 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">4.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">KESELAMATAN DALAM WAD</div>
                <div>4.1 Keselamatan Pesakit dalam wad</div>
                <ul style="${ulStyle}">
                  <li>Identify patient correctly(mengenalpasti pesakit yang betul)</li>
                  <li>Correct medication (meningkatkan keselamatan dan berhati-hati berkaitan medikasi ubatan)</li>
                  <li>Improve infective communication (meningkatkan komunikasi berkesan)</li>
                  <li>Correct procedure (memastikan tempat/ Kawasan dan pesakit yang betul dalam prosedur)</li>
                  <li>Reduced infection (mengurangkan risiko jagaan kesihatan berkaitan infeksi)</li>
                  <li>Prevent patient fall (mengurangkan risiko kecederaan pesakit akibat jatuh)</li>
                </ul>
                <div style="margin-top:1mm">4.2 &nbsp;Lain-lain</div>
                <ul style="${ulStyle}">
                  <li>Dilarang merokok di dalam wad dan kawasan hospital</li>
                  <li>Dilarang membawa peralatan tajam seperti pisau / topi keledar</li>
                  <li>Pintu keluar jika berlaku kecemasan / kebakaran / bencana</li>
                  <li>Lokasi alat pemadam api dalam wad seperti hose reel / fire extinguisher</li>
                  <li>Pos keselamatan (security post) dihadapan pintu masuk wad</li>
                  <li>Pintu keluar jika berlaku kecemasan</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 5 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">5.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">WAKTU MELAWAT (ISNIN – JUMAAT)</div>
                <ul style="${ulStyle}">
                  <li>12.30 Tengahari - 2.00 Petang</li>
                  <li>4.30 Petang &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-7.00 Petang</li>
                </ul>
                <div style="font-weight:bold; margin-top:1.2mm">WAKTU MELAWAT (SABTU, AHAD DAN KELEPASAN AM)</div>
                <ul style="${ulStyle}">
                  <li>12.30 Tengahari - 7.00 Petang</li>
                </ul>
                <div style="font-weight:bold; margin-top:1.2mm">KES-KES TENAT HANYA DIBENARKAN 2 ORANG PELAWAT DALAM SATU MASA DAN SECARA BERGILIR-GILIR.</div>
                <div style="font-weight:bold; margin-top:1.2mm">PAS PELAWAT AKAN DIKELUARKAN OLEH KETUA JURURAWAT / PENYELIA JURURAWAT MENGIKUT KEADAAN PESAKIT TERUTAMA PESAKIT YANG TENAT DAN PERLUKAN BANTUAN SEPENUHNYA.</div>
                <div style="font-weight:bold; margin-top:1.2mm">KANAK-KANAK DIBAWAH UMUR 12 TAHUN TIDAK DIBENARKAN MELAWAT PESAKIT DIDALAM WAD</div>
              </td>
              ${ynCells()}
            </tr>
          </tbody>
        </table>
      </div>`);

    /* ================= MUKA SURAT 2 (Item 6 - 12 bahagian atas) ================= */
    const page2 = F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7.6pt; line-height:1.28">
          ${colgroup}
          <tbody>
            <!-- 6 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">6.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">WAKTU MAKAN :</div>
                <ul style="${ulStyle}">
                  <li>Sarapan Pagi &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;8.00 pagi – 8.30 pagi</li>
                  <li>Makan Tengahari &nbsp;&nbsp;&nbsp;- &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;12.00 tengahari – 1 Petang</li>
                  <li>Minim Petang &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3.00 petang – 3.30 petang</li>
                  <li>Makan Malam &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;6.00 petang – 7 petang</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 7 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">7.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">RONDAAN HARIAN PEGAWAI PERUBATAN</div>
                <ul style="${ulStyle}">
                  <li>Pesakit akan dilihat dan diperiksa oleh doktor sekurang-kurangnya sekali sehari</li>
                  <li>Kes-kes yang memerlukan pemerhatian pakar/pemeriksaan lanjut, dirujuk ke Hospital Tuanku Ja’afar Seremban/ lain-lain hospital sekiranya perlu.</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 8 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">8.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">ORIENTASI</div>
                <ul style="${ulStyle}">
                  <li>Nurse call system</li>
                  <li>Bilik mandi – paip air panas / paip air sejuk / shower</li>
                  <li>Tandas (mempunyai pemegang untuk pesakit tidak berdaya)</li>
                  <li>Pengunaan tong sampah &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Hitam untuk sampah Domestik<br><span style="padding-left:33.5mm">- Kuning untuk sampah Klinikal</span></li>
                  <li>Bilik hidangan (pantry) - Pesakit / waris tidak dibenarkan masuk.</li>
                  <li>Pesakit tidak dibenarkan meninggalkan wad pada bila-bila masa tanpa kebenaran Pegawai Perubatan / Jururawat bertugas.</li>
                  <li>Pelawat tidak dibenarkan duduk diatas katil yang kosong</li>
                  <li>Pesakit tidak dibenarkan membeli dan duduk makan di kantin</li>
                  <li>Linen yang telah digunakan : Dibilik Utility Kotor spt :-<br>
                    - Tidak tercemar dengan darah / nanah &nbsp;&nbsp;- Gunakan Beg karung Putih<br>
                    - Tercemar dengan darah / nanah &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Gunakan Beg karung Merah berlapik Plastik Merah (aliganated))
                  </li>
                  <li>Pesakit akan ditempatkan dikatil mengikut keadaan semasa kemasukan namun pesakit boleh dipindahkan kekatil lain mengikut keperluan semasa serta mendapat kebenaran dari Pegawai Perubatan yang menjga.</li>
                  <li>Pesakit akan dihantar ke BILIK TRANSIT sekiranya waris tidak dapat atau lambat mengambil pesakit apabila dibenarkan discaj, supaya katil dapat dikosongkan untuk menerima pesakit baru.</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 9 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">9.</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">LAIN-LAIN KEMUDAHAN</div>
                <ul style="${ulStyle}">
                  <li>Bekalan air panas / air suam / air minuman ada di sediakan .</li>
                  <li>Bilik solat untuk pesakit / waris</li>
                  <li>Kantin</li>
                  <li>Tempat letak kereta</li>
                  <li>Tandas awam</li>
                  <li>Kerusi roda</li>
                  <li>Kedai serbaguna</li>
                  <li>Peti Cadangan</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 10 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">10</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">HOSPITAL BEBAS KESAKITAN (PAIN FREE HOSPITAL)</div>
                <ul style="${ulStyle}">
                  <li>Hospital Port Dickson merupakan Hospital Bebas Kesakitan (Pain free Hospital)</li>
                  <li>Setiap pesakit akan dinilai tahap kesakitan setiap 4 jam (5<sup>th</sup> vital sign) dan apabila perlu (PRN)</li>
                  <li>Tahap kesakitan 4 perlu dirujuk kepada Pegawai Perubatan YM untuk Tindakan selanjutnya</li>
                  <li>Tahap kesakitan dinilai menggunakan tool seperti dibawah.</li>
                </ul>
                ${painScaleVisual}
              </td>
              ${ynCells()}
            </tr>
            <!-- 11 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">11</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div><b>HOSPITAL MESRA IBADAH.</b> Antara kemudahan yang disediakan ialah : .</div>
                <ul style="${ulStyle}">
                  <li>Botol spray bagi kemudahan berwuduk pesakit yang tidak berupaya bergerak</li>
                  <li>Debu Tayamum bagi pesakit yang tidak boleh kena air</li>
                  <li>Tanda arah kiblat</li>
                  <li>Yasin, risalah dan buku agama</li>
                  <li>Sejadah, kain pelikat, telekung</li>
                  <li>Pengumuman waktu solat / berbuka puasa</li>
                </ul>
                <div style="margin-top:1.5mm">Bagi pesakit yang memerlukan bantuan, boleh berhubungn dengan kakitangan di wad.</div>
              </td>
              ${ynCells()}
            </tr>
            <!-- 12 (Bahagian atas) -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">12</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">HAK PESAKIT DAN KELUARGA</div>
                <ul style="${ulStyle}">
                  <li>Pesakit berhak menerima perkhidmatan perubatan, diberi layanan yang adil, keizinan persetujuan penyelidikan, derma organ dan dipelihara kerahsiaan pesakit.</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
          </tbody>
        </table>
      </div>`);

    /* ================= MUKA SURAT 3 (Item 12 sambungan - 17 & Tandatangan) ================= */
    const page3 = F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000">
        <table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:7.6pt; line-height:1.28">
          ${colgroup}
          <tbody>
            <!-- 12 (Sambungan) -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm"></td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <ul style="${ulStyle}">
                  <li>Perkembangan semasa pesakit akan dimaklumkan oleh doktor dari masa kesemasa.</li>
                  <li>Pesakit berhak mengetahui peraturan-peraturan hospital termasuk kadar bayaran semasa.</li>
                  <li><b>SPEAK UP</b> : Mengalakkan pesakit bercakap dan bertanya berkaitan dengan penyakit yang dialami dan rawatan yang diberi.</li>
                  <li><b>Kawalan Infeksi</b>- Pesakit diberi penerangan berkaitan “ <i>5 Moments of Hand Hygiene</i>” dan berhak memaklumkan kepada warga kerja hospital jika tidak melakukan.</li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 13 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">13</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <div style="font-weight:bold">HOSPITAL RAKAN BAYI (Wad cempaka, Wad Dahlia &amp; Wad Jasmin)</div>
                <ul style="${ulStyle}">
                  <li><b>Exclusive Breast Feeding</b> – <i>Penyusuan susu ibu sahaja</i> – tiada botol susu, tiada puting tiruan dan tiada susu formula.</li>
                  <li>Risalah-risalah berkaitan dengan<br>
                    - Penyusuan Susu Ibu – sebagai bimbingan dan pengetahuan.<br>
                    - Senarai nama Kumpulan Sokongan Penyusuan Ibu untuk dihubungi jika terdapat &nbsp;masalah berkaitan &nbsp;dengan Penyusuan Susu Ibu semasa dirumah
                  </li>
                  <li style="margin-top:1.5mm"><b><i>MOTHER FRIENDLY CARE. ( Dewan Bersalin)</i></b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;Waris terdekat (suami atau ibu pesakit) boleh menemani pesakit semasa kelahiran mengikut kesesuian keadaan.<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;Makanan/ minuman ringan dibenarkan mengikut keadaan pesakit apabila berada di dewan bersalin.<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;Ibu dibenarkan berada dalam posisi mengikut keselesaan dalam lingkungan katil pesakit.<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;Ibu digalakkan menggunakan analgesia hanya mengikut keperluan dan bukan secara rutin.
                  </li>
                  <li style="margin-top:1.5mm"><b>HOSPITAL RAKAN SUAMI</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;Suami boleh menemani isteri bersalin mengikut garis panduan yang ditetapkan.dan menandatangani borang persetujuan.
                  </li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 14 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">14</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <ul style="${ulStyle}">
                  <li><b>Khidmat sokongan / nasihat keagamaan (jika diperlukan)</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Rujuk Ustazah / Ustaz atau mengikut keagamaan masing-masing yang disenaraikan. (jika perlu)
                  </li>
                  <li style="margin-top:1.5mm"><b>Saluran aduan / penghargaan.</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Borang atau QR code diberikan kepada pesakit sebelum discaj<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Boleh salurkan aduan melalui Pengurus wad / pakar / Pegawai perubatan dan PRO hospital
                  </li>
                  <li style="margin-top:1.5mm"><b>Privasi dan Kerahsiaan rekod / maklumat pesakit</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Rekod pesakit adalah sulit dan dilindungi<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Maklumat peribadi tidak didedahkan tanpa kebenaran<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Hanya petugas kesihatan boleh mengakses rekod<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Penyimpanan rekod secara selamat
                  </li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 15 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">15</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <ul style="${ulStyle}">
                  <li><b>Hak pesakit dan kelurga</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Diberi layanan yang adil, sopan dan hormat<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mendapat rawatan yang selamat dan berkualiti<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Bertanya dan mendapat penjelasan daripada petugas kesihatan<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Melibatkan ahli keluarga / penjaga dalam perbincangan rawatan<br>
                    -
                  </li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 16 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">16</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <ul style="${ulStyle}">
                  <li><b>Kanak-kanak, Orang kurang upaya , warga emas dan populasi berisiko</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Ditemani ibu bapa / penjaga / ahli keluarga<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sokongan emosi dan keselamatan diber keutamaan<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Persetujuan rawatan diperolehi daripada penjaga sah (jika perlu)
                  </li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
            <!-- 17 -->
            <tr>
              <td style="border:${b}; text-align:center; vertical-align:top; padding:1.2mm">17</td>
              <td style="border:${b}; vertical-align:top; padding:1.2mm 2mm">
                <ul style="${ulStyle}">
                  <li><b>Harta benda pesakit</b><br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Pesakit / penjaga dimaklumkan tanggugnjawab ke atas harta benda pesakit<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Barang berharga diserahkan pada penjaga / disimpan dengan selamat (jika ada)<br>
                    - &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Sebarang kehilangan dan kerosakan perlu dilapurkan dengan segera<br>
                    -
                  </li>
                </ul>
              </td>
              ${ynCells()}
            </tr>
          </tbody>
        </table>

        <!-- Bahagian Tandatangan Bawah -->
        <div class="flex" style="justify-content:space-between; align-items:flex-start; font-size:8pt; line-height:1.9; margin-top:7mm">
          <div style="width:82mm">
            <div class="ln-row"><span class="ln-l">Nama Anggota Kerja :</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
            <div class="ln-row"><span class="ln-l">Tarikh dan masa &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
          </div>

          <div style="width:82mm">
            <div class="ln-row"><span class="ln-l">Nama Pesakit / waris pesakit :</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
            <div class="ln-row"><span class="ln-l">Tandatangan pesakit / waris &nbsp;:</span>${F.in({ c: 'grow', style: 'font-size:8pt' })}</div>
          </div>
        </div>
      </div>`);

    return page1 + page2 + page3;
  }

  NFHPD.register({
    id: 'cempaka-orientasi-pesakit-urpd', folder: 'cempaka', order: 14,
    name: 'ORIENTASI PESAKIT UNIT RAWATAN PESAKIT DALAM', icon: 'clipboard-check',
    code: 'HPD/URPD/COP14/2025', orient: 'portrait', render
  });
})();