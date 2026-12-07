/* PLAN DISCAJ PESAKIT WAD MEDICAL ( MULTILDISPLIN )   HPD/PDP/URPD-06 - A4 portrait (2 pages) */
(function () {
  const F = NFHPD.F;

  function render() {
    /* ================= MUKA SURAT 1 ================= */
    const page1 = F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000; font-size:9.5pt; line-height:1.38">
        <div class="r" style="font-weight:bold; font-size:8.5pt; margin-bottom:3mm">HPD/PDP/URPD-06</div>

        <div class="c" style="font-weight:bold; font-size:11pt; line-height:1.45; margin-bottom:6mm">
          <div>PLAN DISCAJ PESAKIT WAD MEDICAL ( MULTILDISPLIN )</div>
          <div>UNIT RAWATAN PESAKIT DALAM HOSPITAL PORT DICKSON</div>
        </div>

        <!-- Item 1 -->
        <div style="margin-bottom:4.5mm">
          <div style="display:flex; align-items:flex-start">
            <span style="min-width:6.5mm">•</span>
            <span>ARAHAN DISCAJ PESAKIT</span>
          </div>
          <div style="padding-left:6.5mm; margin-top:2.5mm">
            <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
              <span style="min-width:7.5mm">•</span>
              <span>Pastikan arahan discaj bertulis oleh Pegawai Perubatan dalam Nota Pesakit / BHT untuk memastikan / mengesahkan pesakit boleh discaj.</span>
            </div>
            <div style="display:flex; align-items:flex-start">
              <span style="min-width:7.5mm">•</span>
              <span>Jika pesakit atau ahli keluarga memohon discaj atas risiko perlu mendapat kebenaran dari Pegawai</span>
            </div>
          </div>
        </div>

        <!-- Item 2 -->
        <div style="margin-bottom:4.5mm">
          <div>2. MEMBERI TAHU PESAKIT DISCAJ</div>
          <div style="padding-left:6.5mm; margin-top:0.8mm">
            <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
              <span style="min-width:6.5mm">2.1</span>
              <span>Jika discaj di minta oleh pesakit / ahli keluarga atas sebab peribadi / atas sebab tertentu. Pesakit dibenarkan oleh Pegawai Perubatan discaj atas risiko sendiri ( AOR ) dengan menandatangani borang “AOR” discaj oleh pesakit / keluarga setelah nasihat di beri oleh Pegawai Perubatan / jururawat.</span>
            </div>
            <div style="display:flex; align-items:flex-start">
              <span style="min-width:6.5mm">2.2</span>
              <span>Discaj akan diberitahu kepada pesakit / keluarga ( jika Ada ) supaya pesakit dapat menghubungi keluarga.</span>
            </div>
          </div>
        </div>

        <!-- Item 3 -->
        <div>
          <div>3. PENGURUSAN NOTA PESAKIT</div>
          <div style="padding-left:6.5mm; margin-top:0.8mm">
            <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
              <span style="min-width:6.5mm">3.1</span>
              <span>‘BILING’ ( Waktu Pejabat ) kepingan caj akan diisi / dikemaskinikan oleh jururawat ? Kerani Hasil. Pesakit / keluarga akan diberitahu jumlah caj. Pembayaran / caj di buat kepada kerani hasil di dalam wad.</span>
            </div>

            <div style="padding-left:6.5mm; margin-bottom:3mm">
              <div>“ BILING” ( Selepas waktu Pejabat / Hari Kelepasan Am )</div>
              <div>Kepingan caj diisi / dikemaskinikan dan dihantar ke Unit Kecemasan untuk pesakit / ahli keluarga membuat pembayaran di Unit tersebut dan kepingan caj akan dihantar ke Pejabat Am pada hari berikutnya.</div>
            </div>

            <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
              <span style="min-width:6.5mm">3.2</span>
              <span>Discaj “ summary “ Noata Pesakit selepas rondaan di buat pada hari pesakit Discaj.<br><span style="padding-left:1.5mm">Noata pesakit akan di hantar ke pejabat rekod dalam tempuh 3 hari waktu bekerja.</span></span>
            </div>

            <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
              <span style="min-width:6.5mm">2.3</span>
              <span>Rawatan susulan – Pesakit / ahli keluarga akan di beritahu tarikh masa dan tempat</span>
            </div>

            <div style="padding-left:6.5mm; margin-bottom:3mm">Klinik Rawatan Susulan</div>

            <div style="margin-bottom:3mm">
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>MOPD – Hari selasa Jam 8.00 Pagi</span></div>
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>ORTHO / SURGICAL – hari rabu jan 8.00 pagi</span></div>
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>GYNAE ( Perempuan ) – hari Khamis jam 8.00 pagi</span></div>
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>KLINIK PAKAR – Tarikh surat rujukan pakar dan hari temujanji diberikan</span></div>
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Rawatan susulan Jabatan Pesakit Luar ( mengikut arahan Pegawai Perubatan )</span></div>
              <div style="display:flex"><span style="min-width:6.5mm">•</span><span>ENT. EYE,SKIN, PS</span></div>
            </div>

            <div>
              <div>3.4 SLIP UBAT</div>
              <div style="padding-left:4.5mm">Slip ubat “ Prescription slip “ditulis oleh Pegawai Perubatan dan diserahkan kepada Unit farmasi untuk mendapat bekalan ubat.</div>
            </div>
          </div>
        </div>
      </div>`);

    /* ================= MUKA SURAT 2 ================= */
    const page2 = F.page(`
      <div style="font-family:Arial, Helvetica, sans-serif; color:#000; font-size:9.5pt; line-height:1.38">
        <div style="margin-top:16mm">
          <!-- Item 4 -->
          <div style="margin-bottom:4.5mm">
            <div>4. Memberitahu Klinik Kesihatan</div>
            <div style="padding-left:6.5mm; margin-top:2.5mm">
              <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
                <span style="min-width:6.5mm">4.1</span>
                <span>Bagi kes penyakit berjangkit notifikasi kepada Pejabat Kesihatan / PHI / Jururawat yang berkenaan diberitahu melalui telefon.</span>
              </div>
              <div style="display:flex; align-items:flex-start; margin-bottom:3mm">
                <span style="min-width:6.5mm">4.2</span>
                <span>Bagi kes yang discaj atas risiko sendiri ( AOR DISCHARGE ) Jururawat di klinik kesihatan akan diberitahu melalui telefon perihal pesakit yang discaj itu.</span>
              </div>
              <div>
                <div>4.3 Kad seperti berikut diserahkan kepada pesakit / ahli keluarga pesakit</div>
                <div style="padding-left:6.5mm">
                  <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Kad Medi Alert</span></div>
                  <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Kad Klinik Susulan</span></div>
                  <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Risalah yang berhubung kait dengan penyakit pesakit</span></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Item 5 -->
          <div style="margin-bottom:4.5mm">
            <div>5. Pendidikan Kesihatan</div>
            <div style="padding-left:13mm">Pendidikan kesihatan di berikan kepada pesakit dan ahli keluarga oleh Jururawat sebelum pesakit keluar wad.</div>
          </div>

          <!-- Item 6 -->
          <div style="margin-bottom:4.5mm">
            <div>6. Tag Nama Pesakit</div>
            <div style="padding-left:13mm"><span style="display:inline-block; min-width:13mm">\`</span>Memotong tag plastic identifikasi sebelum pesakit keluar dari wad</div>
          </div>

          <!-- Item 7 -->
          <div style="margin-bottom:4.5mm">
            <div>7. Mengemas Katil Pesakit</div>
            <div style="padding-left:6.5mm; margin-top:2.5mm">
              <div>7.1 Selepas Discaj</div>
              <div style="padding-left:6.5mm">
                <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Linen / Kainan di katil Pesakit di keluarkan dan di masukkan kedalam linen bag.</span></div>
                <div style="display:flex"><span style="min-width:6.5mm">•</span><span>“Operative” sinar jernih akan menjalankan tugas mencuci katil , loker dan cardiac table.</span></div>
                <div style="display:flex"><span style="min-width:6.5mm">•</span><span>Tilam dan bantal di anginkan selama 1 jam.</span></div>
              </div>
            </div>
          </div>

          <!-- Item 8 -->
          <div style="margin-bottom:22mm">
            <div>8. 8.1 Pastikan BHT siap di “summary” kad Kecemasan, kad Pesakit Luar dan Keputusan</div>
            <div style="padding-left:6.5mm">makmal di dispaj kebilik. Lad , kepingan caj keluar di hantar ke pejabat Am</div>
            <div style="padding-left:6.5mm">8.2 Tulis dalam buku dispatch BHT / X-Ray (jika ada) untuk dihantar ke pejabat rekod</div>
            <div style="padding-left:6.5mm">8.3 Kes-kes Medicoligal BHT ? OPC / X-Ray ke Pejabat Rekod.</div>
          </div>

          <!-- Maklumat Pesakit & Anggota Bawah -->
          <div style="font-size:9.5pt; line-height:2.1">
            <div class="ln-row">
              <span class="ln-l" style="min-width:64mm">NAMA PESAKIT</span>
              ${F.in({ pt: 'name', style: 'width:86mm; font-size:9.5pt' })}
            </div>
            <div class="ln-row">
              <span class="ln-l" style="min-width:64mm">NO KAD PENGENALAN</span>
              <span class="ln-l">:</span>
              ${F.in({ pt: 'ic', style: 'width:86mm; font-size:9.5pt' })}
            </div>
            <div class="ln-row">
              <span class="ln-l" style="min-width:64mm">NAMA ANGGOTA KEJURURAWATAN</span>
              <span class="ln-l">:</span>
              ${F.in({ style: 'width:86mm; font-size:9.5pt' })}
            </div>
            <div class="ln-row">
              <span class="ln-l" style="min-width:64mm">TARIKH DISCAJ</span>
              <span class="ln-l">: &nbsp;&nbsp;</span>
              ${F.date({ style: 'width:82mm; font-size:9.5pt' })}
            </div>
            <div class="ln-row">
              <span class="ln-l" style="min-width:64mm">MASA DISCAJ</span>
              <span class="ln-l">:</span>
              ${F.in({ style: 'width:86mm; font-size:9.5pt' })}
            </div>
          </div>
        </div>
      </div>`);

    return page1 + page2;
  }

  NFHPD.register({
    id: 'cempaka-plan-discaj-pesakit', folder: 'cempaka', order: 16,
    name: 'PLAN DISCAJ PESAKIT WAD MEDICAL ( MULTILDISPLIN )', icon: 'file-text',
    code: 'HPD/PDP/URPD-06', orient: 'portrait', render
  });
})();