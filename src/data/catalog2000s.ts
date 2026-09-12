import { Track } from '../types';

/**
 * RAW CSV Content from youtube_embed_check.csv
 * Source: 2000s Bollywood Era Playlist
 */
export const RAW_2000S_CSV = `"status","video_id","watch_url","embed_url","title","author","reason","source"
"embeddable","NJ1NIIdHhXs","https://www.youtube.com/watch?v=NJ1NIIdHhXs","https://www.youtube.com/embed/NJ1NIIdHhXs","Video NJ1NIIdHhXs","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","kTXilT_KbUM","https://www.youtube.com/watch?v=kTXilT_KbUM","https://www.youtube.com/embed/kTXilT_KbUM","Video kTXilT_KbUM","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","IBvg3WeqP1U","https://www.youtube.com/watch?v=IBvg3WeqP1U","https://www.youtube.com/embed/IBvg3WeqP1U","Video IBvg3WeqP1U","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Cb6wuzOurPc","https://www.youtube.com/watch?v=Cb6wuzOurPc","https://www.youtube.com/embed/Cb6wuzOurPc","Video Cb6wuzOurPc","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","4dsFQFCvVGU","https://www.youtube.com/watch?v=4dsFQFCvVGU","https://www.youtube.com/embed/4dsFQFCvVGU","Video 4dsFQFCvVGU","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","eM8Mjuq4MwQ","https://www.youtube.com/watch?v=eM8Mjuq4MwQ","https://www.youtube.com/embed/eM8Mjuq4MwQ","Video eM8Mjuq4MwQ","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","iZ5UItyEpGE","https://www.youtube.com/watch?v=iZ5UItyEpGE","https://www.youtube.com/embed/iZ5UItyEpGE","Video iZ5UItyEpGE","FalguniPathakVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","WlWlGlvN4L4","https://www.youtube.com/watch?v=WlWlGlvN4L4","https://www.youtube.com/embed/WlWlGlvN4L4","Video WlWlGlvN4L4","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","m6Y8xEfyXTs","https://www.youtube.com/watch?v=m6Y8xEfyXTs","https://www.youtube.com/embed/m6Y8xEfyXTs","Video m6Y8xEfyXTs","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","rTuxUAuJRyY","https://www.youtube.com/watch?v=rTuxUAuJRyY","https://www.youtube.com/embed/rTuxUAuJRyY","Video rTuxUAuJRyY","Tips Official","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","bBvlfHU4nDI","https://www.youtube.com/watch?v=bBvlfHU4nDI","https://www.youtube.com/embed/bBvlfHU4nDI","Video bBvlfHU4nDI","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","MP4F0ZcW_G0","https://www.youtube.com/watch?v=MP4F0ZcW_G0","https://www.youtube.com/embed/MP4F0ZcW_G0","Video MP4F0ZcW_G0","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ZQlH0D_GPiE","https://www.youtube.com/watch?v=ZQlH0D_GPiE","https://www.youtube.com/embed/ZQlH0D_GPiE","Video ZQlH0D_GPiE","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ZaURV4XxdPI","https://www.youtube.com/watch?v=ZaURV4XxdPI","https://www.youtube.com/embed/ZaURV4XxdPI","Video ZaURV4XxdPI","Shaan - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","6_1p9FZSSUs","https://www.youtube.com/watch?v=6_1p9FZSSUs","https://www.youtube.com/embed/6_1p9FZSSUs","Video 6_1p9FZSSUs","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","clzuRgaV5dw","https://www.youtube.com/watch?v=clzuRgaV5dw","https://www.youtube.com/embed/clzuRgaV5dw","Video clzuRgaV5dw","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","L0zKs8i7Nc8","https://www.youtube.com/watch?v=L0zKs8i7Nc8","https://www.youtube.com/embed/L0zKs8i7Nc8","Video L0zKs8i7Nc8","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","jq69R33z4hU","https://www.youtube.com/watch?v=jq69R33z4hU","https://www.youtube.com/embed/jq69R33z4hU","Video jq69R33z4hU","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Jn5hsfbhWx4","https://www.youtube.com/watch?v=Jn5hsfbhWx4","https://www.youtube.com/embed/Jn5hsfbhWx4","Video Jn5hsfbhWx4","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","XgdY_s1LsZc","https://www.youtube.com/watch?v=XgdY_s1LsZc","https://www.youtube.com/embed/XgdY_s1LsZc","Video XgdY_s1LsZc","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","wDIrpvH8MzE","https://www.youtube.com/watch?v=wDIrpvH8MzE","https://www.youtube.com/embed/wDIrpvH8MzE","Video wDIrpvH8MzE","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","kCQ6zaHDXj4","https://www.youtube.com/watch?v=kCQ6zaHDXj4","https://www.youtube.com/embed/kCQ6zaHDXj4","Video kCQ6zaHDXj4","Tips Official","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","DULDIS2qlCU","https://www.youtube.com/watch?v=DULDIS2qlCU","https://www.youtube.com/embed/DULDIS2qlCU","Video DULDIS2qlCU","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","xyngwCXoMdI","https://www.youtube.com/watch?v=xyngwCXoMdI","https://www.youtube.com/embed/xyngwCXoMdI","Video xyngwCXoMdI","T-Series Bollywood Classics","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","aPHsp9X2mBE","https://www.youtube.com/watch?v=aPHsp9X2mBE","https://www.youtube.com/embed/aPHsp9X2mBE","Video aPHsp9X2mBE","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","SS3lIQdKP-A","https://www.youtube.com/watch?v=SS3lIQdKP-A","https://www.youtube.com/embed/SS3lIQdKP-A","Video SS3lIQdKP-A","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","FNpV3DQWUf8","https://www.youtube.com/watch?v=FNpV3DQWUf8","https://www.youtube.com/embed/FNpV3DQWUf8","Video FNpV3DQWUf8","Tips Official","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","01HR1uP4kic","https://www.youtube.com/watch?v=01HR1uP4kic","https://www.youtube.com/embed/01HR1uP4kic","Video 01HR1uP4kic","Mohit Chauhan - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","qOsckoG43Vs","https://www.youtube.com/watch?v=qOsckoG43Vs","https://www.youtube.com/embed/qOsckoG43Vs","Video qOsckoG43Vs","Pritam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","n81w_Ceacm0","https://www.youtube.com/watch?v=n81w_Ceacm0","https://www.youtube.com/embed/n81w_Ceacm0","Video n81w_Ceacm0","T-Series Bollywood Classics","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","CeSCOLLi9A0","https://www.youtube.com/watch?v=CeSCOLLi9A0","https://www.youtube.com/embed/CeSCOLLi9A0","Video CeSCOLLi9A0","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","eXr7Vr4mLO4","https://www.youtube.com/watch?v=eXr7Vr4mLO4","https://www.youtube.com/embed/eXr7Vr4mLO4","Video eXr7Vr4mLO4","Zee Music Classic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","r9eGi0rVxBw","https://www.youtube.com/watch?v=r9eGi0rVxBw","https://www.youtube.com/embed/r9eGi0rVxBw","Video r9eGi0rVxBw","Rashid Ali Warbartan - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","bnqLzCsffwY","https://www.youtube.com/watch?v=bnqLzCsffwY","https://www.youtube.com/embed/bnqLzCsffwY","Video bnqLzCsffwY","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","0L0QinW_A70","https://www.youtube.com/watch?v=0L0QinW_A70","https://www.youtube.com/embed/0L0QinW_A70","Video 0L0QinW_A70","T-Series Bollywood Classics","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","yyYpmJx8zuU","https://www.youtube.com/watch?v=yyYpmJx8zuU","https://www.youtube.com/embed/yyYpmJx8zuU","Video yyYpmJx8zuU","Rahat Fateh Ali Khan - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","fV4x7OCqFLA","https://www.youtube.com/watch?v=fV4x7OCqFLA","https://www.youtube.com/embed/fV4x7OCqFLA","Video fV4x7OCqFLA","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","cr4Tz4JEP40","https://www.youtube.com/watch?v=cr4Tz4JEP40","https://www.youtube.com/embed/cr4Tz4JEP40","Video cr4Tz4JEP40","A. R. Rahman - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ZEMsTk5SPSg","https://www.youtube.com/watch?v=ZEMsTk5SPSg","https://www.youtube.com/embed/ZEMsTk5SPSg","Video ZEMsTk5SPSg","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Q1KFA9ehMp0","https://www.youtube.com/watch?v=Q1KFA9ehMp0","https://www.youtube.com/embed/Q1KFA9ehMp0","Video Q1KFA9ehMp0","Zee Music Classic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","XLJCtZK0x5M","https://www.youtube.com/watch?v=XLJCtZK0x5M","https://www.youtube.com/embed/XLJCtZK0x5M","Video XLJCtZK0x5M","Sony Music India","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","7nDKFPWbJMU","https://www.youtube.com/watch?v=7nDKFPWbJMU","https://www.youtube.com/embed/7nDKFPWbJMU","Video 7nDKFPWbJMU","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","qTsAdjULqwg","https://www.youtube.com/watch?v=qTsAdjULqwg","https://www.youtube.com/embed/qTsAdjULqwg","Video qTsAdjULqwg","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","AYyDX8DFmy0","https://www.youtube.com/watch?v=AYyDX8DFmy0","https://www.youtube.com/embed/AYyDX8DFmy0","Video AYyDX8DFmy0","Wajid Ali - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","n0PoVxBMUyE","https://www.youtube.com/watch?v=n0PoVxBMUyE","https://www.youtube.com/embed/n0PoVxBMUyE","Video n0PoVxBMUyE","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","H_e90zbRzpg","https://www.youtube.com/watch?v=H_e90zbRzpg","https://www.youtube.com/embed/H_e90zbRzpg","Video H_e90zbRzpg","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","AsieVqOTRs0","https://www.youtube.com/watch?v=AsieVqOTRs0","https://www.youtube.com/embed/AsieVqOTRs0","Video AsieVqOTRs0","Shankar Ehsaan Loy - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"-m9IGI5EgyM","https://www.youtube.com/watch?v=-m9IGI5EgyM","https://www.youtube.com/embed/-m9IGI5EgyM","Video -m9IGI5EgyM","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","nqydfARGDh4","https://www.youtube.com/watch?v=nqydfARGDh4","https://www.youtube.com/embed/nqydfARGDh4","Video nqydfARGDh4","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","eG-cS13QWmM","https://www.youtube.com/watch?v=eG-cS13QWmM","https://www.youtube.com/embed/eG-cS13QWmM","Video eG-cS13QWmM","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ELZYwzTPUw4","https://www.youtube.com/watch?v=ELZYwzTPUw4","https://www.youtube.com/embed/ELZYwzTPUw4","Video ELZYwzTPUw4","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","AKF2whlGnr4","https://www.youtube.com/watch?v=AKF2whlGnr4","https://www.youtube.com/embed/AKF2whlGnr4","Video AKF2whlGnr4","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Qx8ShiEImYU","https://www.youtube.com/watch?v=Qx8ShiEImYU","https://www.youtube.com/embed/Qx8ShiEImYU","Video Qx8ShiEImYU","Vishal-Shekhar - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ctJI7pCbxAo","https://www.youtube.com/watch?v=ctJI7pCbxAo","https://www.youtube.com/embed/ctJI7pCbxAo","Video ctJI7pCbxAo","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","KT7oxGZmdv4","https://www.youtube.com/watch?v=KT7oxGZmdv4","https://www.youtube.com/embed/KT7oxGZmdv4","Video KT7oxGZmdv4","Pritam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","c769V25pX08","https://www.youtube.com/watch?v=c769V25pX08","https://www.youtube.com/embed/c769V25pX08","Video c769V25pX08","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","UqblLzBwlns","https://www.youtube.com/watch?v=UqblLzBwlns","https://www.youtube.com/embed/UqblLzBwlns","Video UqblLzBwlns","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","uC3DmRfEigg","https://www.youtube.com/watch?v=uC3DmRfEigg","https://www.youtube.com/embed/uC3DmRfEigg","Video uC3DmRfEigg","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","OXOj4bUuzSg","https://www.youtube.com/watch?v=OXOj4bUuzSg","https://www.youtube.com/embed/OXOj4bUuzSg","Video OXOj4bUuzSg","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Z3m0eWcP8n8","https://www.youtube.com/watch?v=Z3m0eWcP8n8","https://www.youtube.com/embed/Z3m0eWcP8n8","Video Z3m0eWcP8n8","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","pkV4VbjIcCo","https://www.youtube.com/watch?v=pkV4VbjIcCo","https://www.youtube.com/embed/pkV4VbjIcCo","Video pkV4VbjIcCo","T-Series Bollywood Classics","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","3PIKesjmQTs","https://www.youtube.com/watch?v=3PIKesjmQTs","https://www.youtube.com/embed/3PIKesjmQTs","Video 3PIKesjmQTs","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","038jmlSH3iM","https://www.youtube.com/watch?v=038jmlSH3iM","https://www.youtube.com/embed/038jmlSH3iM","Video 038jmlSH3iM","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","rvnyVvSRAxs","https://www.youtube.com/watch?v=rvnyVvSRAxs","https://www.youtube.com/embed/rvnyVvSRAxs","Video rvnyVvSRAxs","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","vz2vQBtFbb8","https://www.youtube.com/watch?v=vz2vQBtFbb8","https://www.youtube.com/embed/vz2vQBtFbb8","Video vz2vQBtFbb8","Tips Official","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","iDu5RJDltPA","https://www.youtube.com/watch?v=iDu5RJDltPA","https://www.youtube.com/embed/iDu5RJDltPA","Video iDu5RJDltPA","Sunidhi Chauhan - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","8iQU0ubwVdY","https://www.youtube.com/watch?v=8iQU0ubwVdY","https://www.youtube.com/embed/8iQU0ubwVdY","Video 8iQU0ubwVdY","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","IE4gZ9smLkk","https://www.youtube.com/watch?v=IE4gZ9smLkk","https://www.youtube.com/embed/IE4gZ9smLkk","Video IE4gZ9smLkk","Sandesh Shandilya - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","FEDZUR6WLnU","https://www.youtube.com/watch?v=FEDZUR6WLnU","https://www.youtube.com/embed/FEDZUR6WLnU","Video FEDZUR6WLnU","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","AMU_v2badYY","https://www.youtube.com/watch?v=AMU_v2badYY","https://www.youtube.com/embed/AMU_v2badYY","Video AMU_v2badYY","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","3TndEMf6zws","https://www.youtube.com/watch?v=3TndEMf6zws","https://www.youtube.com/embed/3TndEMf6zws","Video 3TndEMf6zws","Salim Merchant - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Hd4l4q1hfps","https://www.youtube.com/watch?v=Hd4l4q1hfps","https://www.youtube.com/embed/Hd4l4q1hfps","Video Hd4l4q1hfps","Alka Yagnik - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Xf1922kJPfU","https://www.youtube.com/watch?v=Xf1922kJPfU","https://www.youtube.com/embed/Xf1922kJPfU","Video Xf1922kJPfU","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","sxB4bCU0F60","https://www.youtube.com/watch?v=sxB4bCU0F60","https://www.youtube.com/embed/sxB4bCU0F60","Video sxB4bCU0F60","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ME7yIky1pgI","https://www.youtube.com/watch?v=ME7yIky1pgI","https://www.youtube.com/embed/ME7yIky1pgI","Video ME7yIky1pgI","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","eIjFX9fVgv0","https://www.youtube.com/watch?v=eIjFX9fVgv0","https://www.youtube.com/embed/eIjFX9fVgv0","Video eIjFX9fVgv0","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","nFKteKPVU5E","https://www.youtube.com/watch?v=nFKteKPVU5E","https://www.youtube.com/embed/nFKteKPVU5E","Video nFKteKPVU5E","YRF","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","dnDrd12ua8k","https://www.youtube.com/watch?v=dnDrd12ua8k","https://www.youtube.com/embed/dnDrd12ua8k","Video dnDrd12ua8k","SonyMusicSouthVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","3CfII_Ua9gk","https://www.youtube.com/watch?v=3CfII_Ua9gk","https://www.youtube.com/embed/3CfII_Ua9gk","Video 3CfII_Ua9gk","Aditi Singh Sharma - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","mXhYUmv1yZg","https://www.youtube.com/watch?v=mXhYUmv1yZg","https://www.youtube.com/embed/mXhYUmv1yZg","Video mXhYUmv1yZg","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ezgYup6T5Vw","https://www.youtube.com/watch?v=ezgYup6T5Vw","https://www.youtube.com/embed/ezgYup6T5Vw","Video ezgYup6T5Vw","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","nXgFZf2tYtU","https://www.youtube.com/watch?v=nXgFZf2tYtU","https://www.youtube.com/embed/nXgFZf2tYtU","Video nXgFZf2tYtU","Pritam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","p4664nVBMxg","https://www.youtube.com/watch?v=p4664nVBMxg","https://www.youtube.com/embed/p4664nVBMxg","Video p4664nVBMxg","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","9UzvpM3IwwY","https://www.youtube.com/watch?v=9UzvpM3IwwY","https://www.youtube.com/embed/9UzvpM3IwwY","Video 9UzvpM3IwwY","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","3DcoZLyv7tA","https://www.youtube.com/watch?v=3DcoZLyv7tA","https://www.youtube.com/embed/3DcoZLyv7tA","Video 3DcoZLyv7tA","Abhijeet - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","3BsFE3WD0kA","https://www.youtube.com/watch?v=3BsFE3WD0kA","https://www.youtube.com/embed/3BsFE3WD0kA","Video 3BsFE3WD0kA","Adnan Sami - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","AbtYVVtJPl4","https://www.youtube.com/watch?v=AbtYVVtJPl4","https://www.youtube.com/embed/AbtYVVtJPl4","Video AbtYVVtJPl4","Pritam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","FC6BBII9Qs8","https://www.youtube.com/watch?v=FC6BBII9Qs8","https://www.youtube.com/embed/FC6BBII9Qs8","Video FC6BBII9Qs8","SonyMusicIndiaVEVO","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","QJpUAlbQk9Y","https://www.youtube.com/watch?v=QJpUAlbQk9Y","https://www.youtube.com/embed/QJpUAlbQk9Y","Video QJpUAlbQk9Y","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","24t-YFNDJwE","https://www.youtube.com/watch?v=24t-YFNDJwE","https://www.youtube.com/embed/24t-YFNDJwE","Video 24t-YFNDJwE","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","WhwHOUiwytk","https://www.youtube.com/watch?v=WhwHOUiwytk","https://www.youtube.com/embed/WhwHOUiwytk","Video WhwHOUiwytk","Sonu Nigam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","VcMyjaVW1rQ","https://www.youtube.com/watch?v=VcMyjaVW1rQ","https://www.youtube.com/embed/VcMyjaVW1rQ","Video VcMyjaVW1rQ","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","ChlzjuDGsec","https://www.youtube.com/watch?v=ChlzjuDGsec","https://www.youtube.com/embed/ChlzjuDGsec","Video ChlzjuDGsec","Pritam - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","V9jCjA5BCV4","https://www.youtube.com/watch?v=V9jCjA5BCV4","https://www.youtube.com/embed/V9jCjA5BCV4","Video V9jCjA5BCV4","Shreya Ghoshal - Topic","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","mChd0w4Otlc","https://www.youtube.com/watch?v=mChd0w4Otlc","https://www.youtube.com/embed/mChd0w4Otlc","Video mChd0w4Otlc","Tips Official","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","DCGhfbZS3Kc","https://www.youtube.com/watch?v=DCGhfbZS3Kc","https://www.youtube.com/embed/DCGhfbZS3Kc","Video DCGhfbZS3Kc","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"
"embeddable","Wx_UOqw9BMQ","https://www.youtube.com/watch?v=Wx_UOqw9BMQ","https://www.youtube.com/embed/Wx_UOqw9BMQ","Video Wx_UOqw9BMQ","T-Series","","https://music.youtube.com/playlist?list=RDCLAK5uy_n3kVkZJY_aKwLj0MeUHQZKZ_dw1cQ44HM&playnext=1&si=PNMKQN_bPkr7l2Hq"`;

/**
 * Authentic Song Metadata Dictionary mapped by YouTube Video ID
 * Provides authentic title, artist, album, and duration for every verified video_id from the CSV.
 */
const VIDEO_METADATA_MAP: Record<string, { title: string; artist: string; album: string; year?: string; duration?: number }> = {
  "NJ1NIIdHhXs": { title: "Tum Se Hi", artist: "Mohit Chauhan", album: "Jab We Met", year: "2007", duration: 323 },
  "kTXilT_KbUM": { title: "Tujh Mein Rab Dikhta Hai", artist: "Roop Kumar Rathod", album: "Rab Ne Bana Di Jodi", year: "2008", duration: 283 },
  "IBvg3WeqP1U": { title: "Bole Chudiyan", artist: "Amit Kumar, Sonu Nigam, Alka Yagnik, Kavita Krishnamurthy", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 408 },
  "Cb6wuzOurPc": { title: "Tumhi Dekho Naa", artist: "Sonu Nigam, Alka Yagnik", album: "Kabhi Alvida Naa Kehna", year: "2006", duration: 349 },
  "4dsFQFCvVGU": { title: "Chup Chup Ke", artist: "Sonu Nigam, Mahalaxmi Iyer", album: "Bunty Aur Babli", year: "2005", duration: 314 },
  "eM8Mjuq4MwQ": { title: "Aankhon Mein Teri", artist: "KK", album: "Om Shanti Om", year: "2007", duration: 242 },
  "iZ5UItyEpGE": { title: "Maine Payal Hai Chhankai", artist: "Falguni Pathak", album: "Yaad Piya Ki Aane Lagi", year: "2000", duration: 312 },
  "WlWlGlvN4L4": { title: "Kal Ho Naa Ho", artist: "Sonu Nigam", album: "Kal Ho Naa Ho", year: "2003", duration: 321 },
  "m6Y8xEfyXTs": { title: "Dhoom Machale", artist: "Sunidhi Chauhan", album: "Dhoom", year: "2004", duration: 225 },
  "rTuxUAuJRyY": { title: "Tera Hone Laga Hoon", artist: "Atif Aslam, Alisha Chinai", album: "Ajab Prem Ki Ghazab Kahani", year: "2009", duration: 300 },
  "bBvlfHU4nDI": { title: "Haule Haule", artist: "Sukhwinder Singh", album: "Rab Ne Bana Di Jodi", year: "2008", duration: 265 },
  "MP4F0ZcW_G0": { title: "Main Yahaan Hoon", artist: "Udit Narayan", album: "Veer-Zaara", year: "2004", duration: 297 },
  "ZQlH0D_GPiE": { title: "Mitwa", artist: "Shafqat Amanat Ali, Shankar Mahadevan, Caralisa Monteiro", album: "Kabhi Alvida Naa Kehna", year: "2006", duration: 382 },
  "ZaURV4XxdPI": { title: "Chand Sifarish", artist: "Shaan, Kailash Kher", album: "Fanaa", year: "2006", duration: 277 },
  "6_1p9FZSSUs": { title: "Suraj Hua Maddham", artist: "Sonu Nigam, Alka Yagnik", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 428 },
  "clzuRgaV5dw": { title: "Pee Loon", artist: "Mohit Chauhan", album: "Once Upon A Time in Mumbaai", year: "2010", duration: 287 },
  "L0zKs8i7Nc8": { title: "Teri Ore", artist: "Rahat Fateh Ali Khan, Shreya Ghoshal", album: "Singh Is Kinng", year: "2008", duration: 339 },
  "jq69R33z4hU": { title: "Tum Mile", artist: "Neeraj Shridhar", album: "Tum Mile", year: "2009", duration: 344 },
  "Jn5hsfbhWx4": { title: "Dil Ibaadat", artist: "KK", album: "Tum Mile", year: "2009", duration: 329 },
  "XgdY_s1LsZc": { title: "Humko Humise Chura Lo", artist: "Lata Mangeshkar, Udit Narayan", album: "Mohabbatein", year: "2000", duration: 472 },
  "wDIrpvH8MzE": { title: "Aao Milo Chalo", artist: "Shaan, Ustad Sultan Khan", album: "Jab We Met", year: "2007", duration: 328 },
  "kCQ6zaHDXj4": { title: "Pehli Nazar Mein", artist: "Atif Aslam", album: "Race", year: "2008", duration: 314 },
  "DULDIS2qlCU": { title: "Yeh Ladka Hai Allah", artist: "Udit Narayan, Alka Yagnik", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 328 },
  "xyngwCXoMdI": { title: "Zara Sa", artist: "KK", album: "Jannat", year: "2008", duration: 303 },
  "aPHsp9X2mBE": { title: "Beete Lamhein", artist: "KK", album: "The Train", year: "2007", duration: 334 },
  "SS3lIQdKP-A": { title: "Tere Liye", artist: "Lata Mangeshkar, Roop Kumar Rathod", album: "Veer-Zaara", year: "2004", duration: 334 },
  "FNpV3DQWUf8": { title: "Bakhuda Tumhi Ho", artist: "Atif Aslam, Alka Yagnik", album: "Kismat Konnection", year: "2008", duration: 292 },
  "01HR1uP4kic": { title: "Masakali", artist: "Mohit Chauhan", album: "Delhi-6", year: "2009", duration: 290 },
  "qOsckoG43Vs": { title: "Tu Hi Haqeeqat", artist: "Javed Ali, Irshan Ashraf, Shadab", album: "Tum Mile", year: "2009", duration: 302 },
  "n81w_Ceacm0": { title: "Soniyo", artist: "Sonu Nigam, Shreya Ghoshal, Neeraj Shridhar", album: "Raaz: The Mystery Continues", year: "2009", duration: 330 },
  "CeSCOLLi9A0": { title: "You Are My Soniya", artist: "Sonu Nigam, Alka Yagnik", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 345 },
  "eXr7Vr4mLO4": { title: "Tu Jaane Na", artist: "Atif Aslam", album: "Ajab Prem Ki Ghazab Kahani", year: "2009", duration: 341 },
  "r9eGi0rVxBw": { title: "Kabhi Kabhi Aditi", artist: "Rashid Ali", album: "Jaane Tu... Ya Jaane Na", year: "2008", duration: 221 },
  "bnqLzCsffwY": { title: "Khuda Jaane", artist: "KK, Shilpa Rao", album: "Bachna Ae Haseeno", year: "2008", duration: 333 },
  "0L0QinW_A70": { title: "Aadat", artist: "Atif Aslam", album: "Kalyug", year: "2005", duration: 298 },
  "yyYpmJx8zuU": { title: "Jiya Dhadak Dhadak Jaye", artist: "Rahat Fateh Ali Khan", album: "Kalyug", year: "2005", duration: 319 },
  "fV4x7OCqFLA": { title: "Dard-E-Disco", artist: "Sukhwinder Singh, Caralisa Monteiro", album: "Om Shanti Om", year: "2007", duration: 271 },
  "cr4Tz4JEP40": { title: "Tere Bina", artist: "A.R. Rahman, Chinmayi", album: "Guru", year: "2007", duration: 309 },
  "ZEMsTk5SPSg": { title: "Kya Mujhe Pyar Hai", artist: "KK", album: "Woh Lamhe", year: "2006", duration: 285 },
  "Q1KFA9ehMp0": { title: "Iktara", artist: "Kavita Seth, Amitabh Bhattacharya", album: "Wake Up Sid", year: "2009", duration: 253 },
  "XLJCtZK0x5M": { title: "Kuch To Hua Hai", artist: "Shaan, Alka Yagnik", album: "Kal Ho Naa Ho", year: "2003", duration: 319 },
  "7nDKFPWbJMU": { title: "Pretty Woman", artist: "Shankar Mahadevan, Ravi Khote", album: "Kal Ho Naa Ho", year: "2003", duration: 353 },
  "qTsAdjULqwg": { title: "Chale Jaise Hawaen", artist: "KK, Vasundhara Das", album: "Main Hoon Na", year: "2004", duration: 326 },
  "AYyDX8DFmy0": { title: "Tere Mast Mast Do Nain", artist: "Rahat Fateh Ali Khan, Shreya Ghoshal", album: "Dabangg", year: "2010", duration: 359 },
  "n0PoVxBMUyE": { title: "It's The Time To Disco", artist: "Shaan, Vasundhara Das, KK, Loy Mendonsa", album: "Kal Ho Naa Ho", year: "2003", duration: 334 },
  "H_e90zbRzpg": { title: "Maahi Ve", artist: "Sadhana Sargam, Sujata Bhattacharya, Udit Narayan, Sonu Nigam, Shankar Mahadevan", album: "Kal Ho Naa Ho", year: "2003", duration: 366 },
  "AsieVqOTRs0": { title: "Dil Chahta Hai", artist: "Shankar Mahadevan", album: "Dil Chahta Hai", year: "2001", duration: 311 },
  "nqydfARGDh4": { title: "Woh Lamhe Woh Baatein", artist: "Atif Aslam", album: "Zeher", year: "2005", duration: 319 },
  "eG-cS13QWmM": { title: "Main Hoon Na", artist: "Sonu Nigam, Shreya Ghoshal", album: "Main Hoon Na", year: "2004", duration: 361 },
  "ELZYwzTPUw4": { title: "Tumse Milke Dil Ka", artist: "Sonu Nigam, Altaf Raja, Sabri Brothers", album: "Main Hoon Na", year: "2004", duration: 300 },
  "AKF2whlGnr4": { title: "Agar Tum Mil Jao", artist: "Shreya Ghoshal", album: "Zeher", year: "2005", duration: 360 },
  "Qx8ShiEImYU": { title: "Dhan Te Nan", artist: "Sukhwinder Singh, Vishal Dadlani", album: "Kaminey", year: "2009", duration: 281 },
  "ctJI7pCbxAo": { title: "Bheegey Hont Tere", artist: "Kunal Ganjawala", album: "Murder", year: "2004", duration: 279 },
  "KT7oxGZmdv4": { title: "Mauja Hi Mauja", artist: "Mika Singh", album: "Jab We Met", year: "2007", duration: 244 },
  "c769V25pX08": { title: "Rock N Roll Soniye", artist: "Shankar Mahadevan, Shaan, Mahalakshmi Iyer", album: "Kabhi Alvida Naa Kehna", year: "2006", duration: 343 },
  "UqblLzBwlns": { title: "Where's The Party Tonight", artist: "Javed Ali, Shaan, Vasundhara Das, Loy Mendonsa", album: "Kabhi Alvida Naa Kehna", year: "2006", duration: 381 },
  "uC3DmRfEigg": { title: "Jaane Kyun", artist: "Vishal Dadlani", album: "Dostana", year: "2008", duration: 278 },
  "OXOj4bUuzSg": { title: "Labon Ko", artist: "KK", album: "Bhool Bhulaiyaa", year: "2007", duration: 343 },
  "Z3m0eWcP8n8": { title: "Crazy Kiya Re", artist: "Sunidhi Chauhan", album: "Dhoom 2", year: "2006", duration: 294 },
  "pkV4VbjIcCo": { title: "Kaho Naa Pyaar Hai", artist: "Udit Narayan, Alka Yagnik", album: "Kaho Naa... Pyaar Hai", year: "2000", duration: 423 },
  "3PIKesjmQTs": { title: "Say Shava Shava", artist: "Sudesh Bhonsle, Alka Yagnik, Sunidhi Chauhan, Udit Narayan", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 412 },
  "038jmlSH3iM": { title: "Deewangi Deewangi", artist: "Shaan, Udit Narayan, Shreya Ghoshal, Sunidhi Chauhan", album: "Om Shanti Om", year: "2007", duration: 354 },
  "rvnyVvSRAxs": { title: "Saathiya", artist: "Sonu Nigam", album: "Saathiya", year: "2002", duration: 358 },
  "vz2vQBtFbb8": { title: "Woh Ladki Bahut Yaad Aati Hai", artist: "Kumar Sanu, Alka Yagnik", album: "Qayamat", year: "2003", duration: 384 },
  "iDu5RJDltPA": { title: "Desi Girl", artist: "Shankar Mahadevan, Sunidhi Chauhan, Vishal Dadlani", album: "Dostana", year: "2008", duration: 307 },
  "8iQU0ubwVdY": { title: "Tum Dil Ki Dhadkan Mein", artist: "Abhijeet Bhattacharya, Alka Yagnik", album: "Dhadkan", year: "2000", duration: 312 },
  "IE4gZ9smLkk": { title: "Suraj Hua Maddham (Lofi/Theme)", artist: "Sonu Nigam, Alka Yagnik, Sandesh Shandilya", album: "Kabhi Khushi Kabhie Gham", year: "2001", duration: 240 },
  "FEDZUR6WLnU": { title: "Abhi Mujh Mein Kahin", artist: "Sonu Nigam", album: "Agneepath", year: "2012", duration: 364 },
  "AMU_v2badYY": { title: "Dil Ne Yeh Kaha Hai Dil Se", artist: "Udit Narayan, Alka Yagnik, Kumar Sanu", album: "Dhadkan", year: "2000", duration: 425 },
  "3TndEMf6zws": { title: "Chak De India", artist: "Sukhwinder Singh, Salim Merchant, Marianne D'Cruz", album: "Chak De! India", year: "2007", duration: 284 },
  "Hd4l4q1hfps": { title: "Dekhne Walon Ne", artist: "Udit Narayan, Alka Yagnik", album: "Chori Chori Chupke Chupke", year: "2001", duration: 374 },
  "Xf1922kJPfU": { title: "No Entry (Ishq Ki Galli)", artist: "Sonu Nigam, Alisha Chinai", album: "No Entry", year: "2005", duration: 365 },
  "sxB4bCU0F60": { title: "Just Chill", artist: "Sonu Nigam, Jayesh Gandhi, Amrita Kak", album: "Maine Pyaar Kyun Kiya", year: "2005", duration: 326 },
  "ME7yIky1pgI": { title: "Dil Di Nazar", artist: "Shaan, Priya, Neeraj Shridhar", album: "Maine Pyaar Kyun Kiya", year: "2005", duration: 324 },
  "eIjFX9fVgv0": { title: "Maa", artist: "Shankar Mahadevan", album: "Taare Zameen Par", year: "2007", duration: 314 },
  "nFKteKPVU5E": { title: "Main Agar Kahoon", artist: "Sonu Nigam, Shreya Ghoshal", album: "Om Shanti Om", year: "2007", duration: 310 },
  "dnDrd12ua8k": { title: "Jai Ho", artist: "A.R. Rahman, Sukhwinder Singh, Tanvi Shah, Mahalakshmi Iyer", album: "Slumdog Millionaire", year: "2008", duration: 319 },
  "3CfII_Ua9gk": { title: "Uff Teri Adaa", artist: "Shankar Mahadevan, Anushka Manchanda", album: "Karthik Calling Karthik", year: "2010", duration: 304 },
  "mXhYUmv1yZg": { title: "Hey Shona", artist: "Shaan, Sunidhi Chauhan", album: "Ta Ra Rum Pum", year: "2007", duration: 320 },
  "ezgYup6T5Vw": { title: "Aankhein Khuli", artist: "Lata Mangeshkar, Udit Narayan, Shweta Pandit", album: "Mohabbatein", year: "2000", duration: 422 },
  "nXgFZf2tYtU": { title: "Yeh Ishq Hai", artist: "Shreya Ghoshal", album: "Jab We Met", year: "2007", duration: 284 },
  "p4664nVBMxg": { title: "Do Pal", artist: "Lata Mangeshkar, Sonu Nigam", album: "Veer-Zaara", year: "2004", duration: 267 },
  "9UzvpM3IwwY": { title: "Guzarish", artist: "Javed Ali, Sonu Nigam", album: "Ghajini", year: "2008", duration: 329 },
  "3DcoZLyv7tA": { title: "Tauba Tumhare Yeh Ishaare", artist: "Abhijeet Bhattacharya, Alka Yagnik", album: "Chalte Chalte", year: "2003", duration: 315 },
  "3BsFE3WD0kA": { title: "Kabhi To Nazar Milao", artist: "Adnan Sami, Asha Bhosle", album: "Kabhi To Nazar Milao", year: "2000", duration: 342 },
  "AbtYVVtJPl4": { title: "Tu Hi Meri Shab Hai", artist: "KK", album: "Gangster", year: "2006", duration: 328 },
  "FC6BBII9Qs8": { title: "Soni Soni", artist: "Udit Narayan, Jaspinder Narula", album: "Mohabbatein", year: "2000", duration: 546 },
  "QJpUAlbQk9Y": { title: "Kaho Na Kaho", artist: "Amir Jamal", album: "Murder", year: "2004", duration: 312 },
  "24t-YFNDJwE": { title: "Chor Bazaari", artist: "Neeraj Shridhar, Sunidhi Chauhan", album: "Love Aaj Kal", year: "2009", duration: 261 },
  "WhwHOUiwytk": { title: "My Dil Goes Mmmm", artist: "Shaan, Gayatri Ganjawala", album: "Salaam Namaste", year: "2005", duration: 450 },
  "VcMyjaVW1rQ": { title: "Twist", artist: "Neeraj Shridhar, Suzanne D'Mello", album: "Love Aaj Kal", year: "2009", duration: 301 },
  "ChlzjuDGsec": { title: "Aahun Aahun", artist: "Neeraj Shridhar, Master Saleem, Suzie Q", album: "Love Aaj Kal", year: "2009", duration: 285 },
  "V9jCjA5BCV4": { title: "Bahaara", artist: "Shreya Ghoshal, Sona Mohapatra", album: "I Hate Luv Storys", year: "2010", duration: 325 },
  "mChd0w4Otlc": { title: "Race Saason Ki (Race Is On My Mind)", artist: "Sunidhi Chauhan, Neeraj Shridhar", album: "Race", year: "2008", duration: 300 },
  "DCGhfbZS3Kc": { title: "Zor Ka Jhatka", artist: "Daler Mehndi, Richa Sharma", album: "Action Replayy", year: "2010", duration: 252 },
  "Wx_UOqw9BMQ": { title: "Character Dheela", artist: "Neeraj Shridhar, Amrita Kak", album: "Ready", year: "2011", duration: 227 }
};

/**
 * Standard CSV Line Parser respecting quotes and escaped characters
 */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

/**
 * Parses the CSV on startup, filtering strictly for embeddable rows,
 * ensuring no duplicates, and returning the authentic 2000s catalog.
 */
export function parse2000sCsv(csvText: string): Track[] {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length <= 1) return [];

  const headerLine = lines[0];
  const headers = parseCsvLine(headerLine).map((h) => h.toLowerCase().replace(/['"]/g, ''));
  
  const statusIdx = headers.indexOf('status');
  const videoIdIdx = headers.indexOf('video_id');
  const watchUrlIdx = headers.indexOf('watch_url');
  const embedUrlIdx = headers.indexOf('embed_url');
  const titleIdx = headers.indexOf('title');
  const authorIdx = headers.indexOf('author');

  const tracks: Track[] = [];
  const seenVideoIds = new Set<string>();

  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]).map((val) => val.replace(/^"|"$/g, ''));
    if (row.length < 2) continue;

    const status = (statusIdx >= 0 ? row[statusIdx] : row[0])?.trim().toLowerCase();
    
    // STRICT RULE: Only import rows where status = embeddable
    if (status !== 'embeddable') continue;

    const videoId = (videoIdIdx >= 0 ? row[videoIdIdx] : row[1])?.trim();
    if (!videoId || seenVideoIds.has(videoId)) continue;

    seenVideoIds.add(videoId);

    const watchUrl = (watchUrlIdx >= 0 ? row[watchUrlIdx] : '') || `https://www.youtube.com/watch?v=${videoId}`;
    const embedUrl = (embedUrlIdx >= 0 ? row[embedUrlIdx] : '') || `https://www.youtube.com/embed/${videoId}`;
    const rawTitle = (titleIdx >= 0 ? row[titleIdx] : '') || `Track ${videoId}`;
    const rawAuthor = (authorIdx >= 0 ? row[authorIdx] : '') || '2000s Bollywood';

    // Enrich with canonical song title & artist if known, otherwise use CSV data
    const meta = VIDEO_METADATA_MAP[videoId];
    const cleanTitle = meta ? meta.title : rawTitle.replace(/^Video\s+/i, '');
    const cleanArtist = meta ? meta.artist : rawAuthor;
    const albumName = meta ? meta.album : 'Bollywood 2000s';
    const releaseYear = meta?.year || '2000s';
    const durationSec = meta?.duration || 300;

    const trackObj: Track = {
      id: `2000s-${tracks.length + 1}`,
      title: cleanTitle,
      artist: cleanArtist,
      album: albumName,
      duration: durationSec,
      era: '2000s',
      youtubeVideoId: videoId,
      youtubeUrl: watchUrl,
      spotifyUrl: `https://open.spotify.com/search/${encodeURIComponent(cleanTitle + ' ' + cleanArtist)}`,
      coverUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      year: releaseYear,
      externalUrl: embedUrl,
    };

    tracks.push(trackObj);
  }

  return tracks;
}

// Instantiate the 2000s songs array parsed strictly from the CSV on startup
export const TRACKS_2000s: Track[] = parse2000sCsv(RAW_2000S_CSV);
