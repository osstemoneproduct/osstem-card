/* Osstem 디지털 명함 — 공용 모듈 (Osstem Maker · 명함 페이지 · 인쇄 요청 페이지가 같이 써요)
   · QR 스티커 그리기 (디자인 연구소 규격 — 여기만 고치면 세 곳이 함께 바뀌어요)
   · 짧은 주소 · 연락처 파일(vCard) · 링크용 압축
   qr.js(qrcode-generator)를 먼저 불러와야 해요. */
(function(){
const HOST='https://osstemoneproduct.github.io/osstem-card/';
const REPO='osstemoneproduct/osstem-card';
const WM='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHdpZHRoPSIxNDIwLjQ1MjkiIGhlaWdodD0iNjQyLjQ5NzAxIiB2aWV3Qm94PSIwIDAgMTQyMC40NTI5IDY0Mi40OTcwMSI+PHBhdGggZD0iTTAgMGMtMS4yMTgtOC45OTUtNy4yMzYtMzguMjY4LTMzLjQ4Ni0zNy4yNy02LjAyOC4yNDgtMTAuNjE1IDIuMzItMTMuNjMxIDYuMTYtMy4yMTIgNC4wODgtNC44NDMgMTAuMTcxLTQuODQzIDE4LjA4MSAwIDUuNzc3Ljg5NyAxMS40MjkgMS42NDQgMTUuMTUxIDQuMTY4IDIwLjYwMyAxNi44MDMgMzQuNDQgMzEuNDQgMzQuNDQgNi4zOSAwIDExLjI1NS0xLjg2NSAxNC40NjItNS41NDhDLjYyMyAyNS4yNDkgMi4wNjkgMTUuMTA2IDAgMG0yMDkuMTE5IDUyLjgxMWgtLjAwMWMtMS4yMTQuODY2LTEyLjQ2MiA4LjQ3Mi0zMy4xNjEgOC40NzItMTEuMzQyIDAtMzguMzM0LTMuMDM5LTQ0LjA0My0zMS4yMDgtMi41NDYtMTIuNTczIDMuMzgyLTIzLjc4NyAxNy4xNDMtMzIuNDIgNy42MjUtNC43NzYgMjEuODE0LTEzLjY2NSAxOS4yMTMtMjMuNTkxLTIuMjg4LTguNzU0LTE0LjAzNi0xMC4zNDQtMjAuODM0LTEwLjUwOC0xMC43NjktLjI2NS0yNC44MzggNi4xMDYtMjYuMjQgMTMuODA5LjA2OC40NjkuMTMxLjkzNy4xOTEgMS40MDQuMDA4LjAyNC4wNDEuNzEzLjI4NyA1LjczOSAwIDEzLjM5Ni04LjIyOCAyNS44NjktMjMuMTcyIDM1LjEzOC0xNi4yMDcgMTAuMDU3LTIwLjY0OCAxNC41NTMtMjAuNjQ4IDIwLjkxN2wuMTgxIDIuNTA2YzEuMDcyIDcuNzk3IDguNjUzIDEzLjEwNCAxOC44NjUgMTMuMTg5IDE1LjM2OC4xMzIgMjcuMDI4LTkuMDA4IDI3LjE0My05LjFsMS40ODktMS4yMTIuNjk3IDEuNzg0YzAgLjAwNCA4Ljc3NCAyMy4xNTIgOC43NzQgMjMuMTUybC0uODI1LjYyNmMtLjU4Ny40MzktMTQuNTk2IDEwLjcwNC0zOC42OTkgMTAuNzA0LTIxLjkzMSAwLTQ4LjY0LTEwLjYyOC01MS43MzUtNDAuNTcyLTEuMzktMTMuNDE5IDUuMDM3LTI1LjYxOCAxOC4xMS0zNC4zMzhsMS4wOTktLjcyOEM3Mi40MjIuMjYzIDg4LjI1Ni0xMC4yODMgODQuMjY5LTIyLjE5N2MtMi43NDQtOC4yMjctMTAuODItMTIuNzUzLTIyLjc0Mi0xMi43NTMtMTEuODk0IDAtMjUuNDgyIDYuOTEtMzAuMjE5IDE3LjMzMS4wMi4wNjcuMDQ2LjEzOS4wNjYuMjA1LjkzMSAyLjc0IDIuNDg5IDcuMzI4IDMuNTUyIDE3LjYwMS4wMDIuMDA2LjYwMyA4Ljg5My42MDMgOC44OTMgMCAxMi44MTQtNC4wMDUgMjQuMzkzLTExLjU3NSAzMy41MDUtOS41ODMgMTEuNS0yNC4zNTMgMTguMjA2LTQwLjUyNiAxOC4zOTktMzUuMjAxLjE2Mi01OS43NTctMjAuMjMxLTY3LjM3MS01NS45NDgtNC4wODktMTkuMTQ1LTEuMTUtMzUuNzI2IDguNTA0LTQ3Ljk0NyA5Ljc2Ni0xMi4zODIgMjIuNzc5LTE4LjQ0NSAzOS43ODQtMTguNTM1IDkuMjg0LS4wOTkgMzIuMjM3IDEuNTA0IDUwLjUwNyAxNy43N2wtLjA2My0uMWMxNC43NDgtMTUuNjI5IDMyLjY5NS0xOS45OCA0NC44NzctMjAuNTMzIDE0LjYyNy0uNjY2IDMzLjMxOCAyLjMzIDQ5LjM3MSAxNy4wOTYgMy44MjgtMy4zNDYgMTYuMTcxLTE0LjE3NCAzOS4wNDQtMTQuODc1IDI5LjA0OS0uODg5IDQ5Ljk3OCAxMi43NDggNTIuOTY4IDM0LjQ3OCAyLjI0NSAxNi4zMTktNS40NSAyOS42MTEtMjIuODcgMzkuNS0xNC4yMzYgOC4wODUtMTUuOTkgMTAuOTUyLTE0LjYyNCAxNi42MTYgMS43MjIgNy4xNCAxMi42MDEgOC4wOTIgMTUuODkzIDguMjE0IDEyLjIyNi40NTMgMjEuMDUzLTYuNDkyIDIyLjAxOC03LjI4NS4wMTEtLjAwNyAyLjY3Ny0yLjAzOSAyLjY3Ny0yLjAzOWw2LjE1MSAyNC4zOTFjLS4wODkuMjQ0LTEuMTc1IDEuMDI0LTEuMTc1IDEuMDI0IiBzdHlsZT0iZmlsbDojZWI2MTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSAzMTQuMDc2IDI2NS41ODUpIi8+PHBhdGggZD0ibTAgMCA0LjQxIDIyLjkwOWgtOTUuMTU0TC05NS4wNjcgMGgzMC41NDljLS4xMTMtLjU1MS0xOC41Mi04OS4xMS0xOC41Mi04OS4xMWgzNC40MDVMLTMwLjA2MSAweiIgc3R5bGU9ImZpbGw6I2ViNjEwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIgdHJhbnNmb3JtPSJtYXRyaXgoMS41Nzc0OSAwIDAgLTEuNTc3NDkgODA0LjIzIDIxNy4wOSkiLz48cGF0aCBkPSJNMCAwYy40NzMtMS45NDIgMTQuOTczLTU0LjUxMSAxNC45NzMtNTQuNTExbDkuNjQuMDg0TDU4LjM4NS40NDggNDUuOTA4LTYxLjc2MWgzMC42OUw5OS4wMiA1MS42MDJsLTMxLjU2MS0xLjQxNkwyOS45NzUtOS4yMyAxMy41MDIgNTAuMTg3bC0yOC4xODItLjAwMS0yMi43ODEtMTExLjk0N2gyNC45OTJ6IiBzdHlsZT0iZmlsbDojZWI2MTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA5OTguNDkgMjYwLjIzMikiLz48cGF0aCBkPSJNMCAwaDQxLjU2NGw0LjQ0NCAyMi41MDlINC41NjZjLjEwNC41MTMgNC40MDEgMjAuMjUxIDQuNDczIDIwLjYwNWg0NS4xNjZsNC43NjIgMjIuOTA5aC03Ny42NDVMLTQxLjc3LTQ1Ljk3aDc3Ljc4bDQuNDU5IDIyLjc5N2gtNDUuMTh6IiBzdHlsZT0iZmlsbDojZWI2MTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA4NTcuMzEgMjg1LjEwMikiLz48cGF0aCBkPSJNMCAwYy0uOTk4IDMuNTk2LTQuMDEyIDguMDA1LTYuODczIDEwLjc0OS03LjA4NCA2Ljc4Ny0xOC41NDEgOC4yNDEtMjcuODkzIDEuODk2LTMuMDQ3LTIuMDgtNS40MTYtNS4xNTctNS44OTYtNi42MDgtLjM0OC0xLjA1OS4yMzQtMS4yOTYuNzA3LS44ODEuODgxLjc5MSAxLjYwOSAxLjU5NyAyLjYwNSAyLjMxOCA2LjAzNiA0LjMzNiAxNS4xNTUgMi44MTMgMTkuNjMxLTMuODY1IDQuNDU3LTYuNjU4IDIuNzc4LTE1LjQxNy00LjE5NS0xOS4zOTMtNy45ODQtNC41NzItMTkuMTUtMS45MTMtMjMuNTIgOC4xNTItMy4xMzggNy4yMjYtMi4zMyAxOC4yMTcgNi4zOTMgMjUuNjA1IDUuOTEyIDQuOTc0IDEzLjExOSA2LjMyNSAxOS43OTUgNS4zODEgMi45NDctLjQxNyA2LjQ5LTEuNzcxIDguMDY2LTIuNzA2IDEuOTk0LTEuMjA1IDIuMTc0IDEuMDgyLTIuOTgyIDMuNjMyLTkuODI4IDQuODY3LTIzLjI3MiA0LjE2OC0zMy4yMzgtMi41MTQtMTQuNDkxLTkuNzMtMTguMzUtMjkuMzQ1LTguNjM3LTQzLjg0NyA5LjcyMS0xNC41MTEgMjkuMzUzLTE4LjM1OSA0My44NTUtOC42NDRDLTEuMTI5LTIzLjMgMy41MzctMTIuNjU2IDAgMCIgc3R5bGU9ImZpbGw6I2ViNjEwMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIgdHJhbnNmb3JtPSJtYXRyaXgoMS41Nzc0OSAwIDAgLTEuNTc3NDkgMTI3NS41NTUgMTUyLjcxNikiLz48L3N2Zz4=';
const WM_FULL='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbDpzcGFjZT0icHJlc2VydmUiIHdpZHRoPSIxNDIwLjQ1MjkiIGhlaWdodD0iNjQyLjQ5NzAxIiB2aWV3Qm94PSIwIDAgMTQyMC40NTI5IDY0Mi40OTcwMSI+PHBhdGggZD0ibTAgMC0xMi4wODMtNTcuMTY2SC0uMDY1TDEyLjAwNSAwWiIgc3R5bGU9ImZpbGw6IzlmOWZhMDtmaWxsLW9wYWNpdHk6MTtmaWxsLXJ1bGU6bm9uemVybztzdHJva2U6bm9uZSIgdHJhbnNmb3JtPSJtYXRyaXgoMS41Nzc0OSAwIDAgLTEuNTc3NDkgMzU1LjQzMSA0MDkuMjU0KSIvPjxwYXRoIGQ9Ik0wIDBzLTE5LjEwMy0zMi4wMjEtMjEuNzU1LTM2LjQ3NUwtMjcuOTQ4IDBoLTE2LjdMLTU2Ljc0LTU3LjE2NmgxMS41NDRsOC42OTggNDEuMDk0IDYuMzIxLTQxLjA5NGg4LjM5OUwxLjY4NS0xNi40ODJjLTEuOTc5LTkuMzczLTguNjA0LTQwLjY4NC04LjYwNC00MC42ODRINC42MzhMMTYuNzE0IDBaIiBzdHlsZT0iZmlsbDojOWY5ZmEwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA0ODEuMzg0IDQwOS4yNTQpIi8+PHBhdGggZD0iTTAgMGMtMS4zMzktNi4zNzUtNy4zMzctNi45MDgtMTMuMzYzLTYuOTA4aC00LjU1MWMuNDQgMi4wNzYgMi41MSAxMS44NTkgMi44MDYgMTMuMjY1aDYuMDgyYzQuNDM0IDAgNy4xODktLjczOCA4LjQyLTIuMjUzLjUyNi0uNjU3Ljc5Mi0xLjQ3Ny43OTItMi40ODdDLjE4NiAxLjEyNS4xMjIuNTg4IDAgMG0xMC40NDMgMTEuNDY3Yy0yLjkzNyAzLjYyMS04LjMxIDUuNDU5LTE1Ljk3MiA1LjQ1OWgtMTkuMzc3TC0zNi45ODUtNDAuMjRoMTIuMDMzczQuNDYgMjEuMTYyIDQuNzk3IDIyLjc3MWg2LjA5M2MxMC42NDMgMCAyMy4yNzQgMS45NTEgMjYuNDgyIDE3LjE2LjMxNiAxLjQ5OC40NzggMi45MTMuNDc4IDQuMjI5IDAgMi45OTgtLjgyIDUuNTI5LTIuNDU1IDcuNTQ3IiBzdHlsZT0iZmlsbDojOWY5ZmEwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA1ODIuMjgzIDQzNS45NTUpIi8+PHBhdGggZD0ibTAgMCAyLjMyIDExLjA3OGgtMjUuOTE3bDkuNzQ4IDQ2LjA4OGgtMTIuMDE0TC0zNy45MzUgMFoiIHN0eWxlPSJmaWxsOiM5ZjlmYTA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDY3NC4zMjEgNDk5LjQzMykiLz48cGF0aCBkPSJNMCAwYzEuNDg2IDIuNDg4IDguNjM1IDE0LjQ1OSAxMC44MzQgMTguMTMzQzExLjUyNSAxMy45OSAxMy41MzcgMS45NTEgMTMuODYxIDBabTE5LjI2NCAzMy45NzlIOS4zM2wtMzYuOTQzLTU3LjE2NmgxMy41NTZzNy4wNDEgMTEuNjQ2IDcuNjI5IDEyLjYxNWgyMi4zMTNjLjI5NS0xLjUzMiAyLjQ1MS0xMi42MTUgMi40NTEtMTIuNjE1aDEzLjQ2NXoiIHN0eWxlPSJmaWxsOiM5ZjlmYTA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDcyOS45IDQ2Mi44NTUpIi8+PHBhdGggZD0iTTAgMHMtNy4wNDUtMzMuMzA1LTguMTY0LTM4LjU4NEwtMjUuMTc0IDBoLTE0LjU2MmwtMTIuMDgyLTU3LjE2NmgxMi4wMjNzNy4zMDEgMzQuNTIzIDguNDM2IDM5LjlsMTcuMjc5LTM5LjlILS4wNTVMMTIuMDMxIDBaIiBzdHlsZT0iZmlsbDojOWY5ZmEwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA4ODEuMjA3IDQwOS4yNTQpIi8+PHBhdGggZD0ibTAgMC0yLjM0Mi0xMS4wNDFoMTYuODQ2TDQuNzU2LTU3LjE2NkgxNi43N3M5LjM5NiA0NC40NTMgOS43NDggNDYuMTI1aDE2LjgzN0w0NS42OTMgMFoiIHN0eWxlPSJmaWxsOiM5ZjlmYTA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDkyMS4xOTYgNDA5LjI1NCkiLz48cGF0aCBkPSJNMCAwYy0xLjIxOC04Ljk5NS03LjIzNi0zOC4yNjgtMzMuNDg2LTM3LjI3LTYuMDI4LjI0OC0xMC42MTUgMi4zMi0xMy42MzEgNi4xNi0zLjIxMiA0LjA4OC00Ljg0MyAxMC4xNzEtNC44NDMgMTguMDgxIDAgNS43NzcuODk3IDExLjQyOSAxLjY0NCAxNS4xNTEgNC4xNjggMjAuNjAzIDE2LjgwMyAzNC40NCAzMS40NCAzNC40NCA2LjM5IDAgMTEuMjU1LTEuODY1IDE0LjQ2Mi01LjU0OEMuNjIzIDI1LjI0OSAyLjA2OSAxNS4xMDYgMCAwbTIwOS4xMTkgNTIuODExaC0uMDAxYy0xLjIxNC44NjYtMTIuNDYyIDguNDcyLTMzLjE2MSA4LjQ3Mi0xMS4zNDIgMC0zOC4zMzQtMy4wMzktNDQuMDQzLTMxLjIwOC0yLjU0Ni0xMi41NzMgMy4zODItMjMuNzg3IDE3LjE0My0zMi40MiA3LjYyNS00Ljc3NiAyMS44MTQtMTMuNjY1IDE5LjIxMy0yMy41OTEtMi4yODgtOC43NTQtMTQuMDM2LTEwLjM0NC0yMC44MzQtMTAuNTA4LTEwLjc2OS0uMjY1LTI0LjgzOCA2LjEwNi0yNi4yNCAxMy44MDkuMDY4LjQ2OS4xMzEuOTM3LjE5MSAxLjQwNC4wMDguMDI0LjA0MS43MTMuMjg3IDUuNzM5IDAgMTMuMzk2LTguMjI4IDI1Ljg2OS0yMy4xNzIgMzUuMTM4LTE2LjIwNyAxMC4wNTctMjAuNjQ4IDE0LjU1My0yMC42NDggMjAuOTE3bC4xODEgMi41MDZjMS4wNzIgNy43OTcgOC42NTMgMTMuMTA0IDE4Ljg2NSAxMy4xODkgMTUuMzY4LjEzMiAyNy4wMjgtOS4wMDggMjcuMTQzLTkuMWwxLjQ4OS0xLjIxMi42OTcgMS43ODRjMCAuMDA0IDguNzc0IDIzLjE1MiA4Ljc3NCAyMy4xNTJsLS44MjUuNjI2Yy0uNTg3LjQzOS0xNC41OTYgMTAuNzA0LTM4LjY5OSAxMC43MDQtMjEuOTMxIDAtNDguNjQtMTAuNjI4LTUxLjczNS00MC41NzItMS4zOS0xMy40MTkgNS4wMzctMjUuNjE4IDE4LjExLTM0LjMzOGwxLjA5OS0uNzI4QzcyLjQyMi4yNjMgODguMjU2LTEwLjI4MyA4NC4yNjktMjIuMTk3Yy0yLjc0NC04LjIyNy0xMC44Mi0xMi43NTMtMjIuNzQyLTEyLjc1My0xMS44OTQgMC0yNS40ODIgNi45MS0zMC4yMTkgMTcuMzMxLjAyLjA2Ny4wNDYuMTM5LjA2Ni4yMDUuOTMxIDIuNzQgMi40ODkgNy4zMjggMy41NTIgMTcuNjAxLjAwMi4wMDYuNjAzIDguODkzLjYwMyA4Ljg5MyAwIDEyLjgxNC00LjAwNSAyNC4zOTMtMTEuNTc1IDMzLjUwNS05LjU4MyAxMS41LTI0LjM1MyAxOC4yMDYtNDAuNTI2IDE4LjM5OS0zNS4yMDEuMTYyLTU5Ljc1Ny0yMC4yMzEtNjcuMzcxLTU1Ljk0OC00LjA4OS0xOS4xNDUtMS4xNS0zNS43MjYgOC41MDQtNDcuOTQ3IDkuNzY2LTEyLjM4MiAyMi43NzktMTguNDQ1IDM5Ljc4NC0xOC41MzUgOS4yODQtLjA5OSAzMi4yMzcgMS41MDQgNTAuNTA3IDE3Ljc3bC0uMDYzLS4xYzE0Ljc0OC0xNS42MjkgMzIuNjk1LTE5Ljk4IDQ0Ljg3Ny0yMC41MzMgMTQuNjI3LS42NjYgMzMuMzE4IDIuMzMgNDkuMzcxIDE3LjA5NiAzLjgyOC0zLjM0NiAxNi4xNzEtMTQuMTc0IDM5LjA0NC0xNC44NzUgMjkuMDQ5LS44ODkgNDkuOTc4IDEyLjc0OCA1Mi45NjggMzQuNDc4IDIuMjQ1IDE2LjMxOS01LjQ1IDI5LjYxMS0yMi44NyAzOS41LTE0LjIzNiA4LjA4NS0xNS45OSAxMC45NTItMTQuNjI0IDE2LjYxNiAxLjcyMiA3LjE0IDEyLjYwMSA4LjA5MiAxNS44OTMgOC4yMTQgMTIuMjI2LjQ1MyAyMS4wNTMtNi40OTIgMjIuMDE4LTcuMjg1LjAxMS0uMDA3IDIuNjc3LTIuMDM5IDIuNjc3LTIuMDM5bDYuMTUxIDI0LjM5MWMtLjA4OS4yNDQtMS4xNzUgMS4wMjQtMS4xNzUgMS4wMjQiIHN0eWxlPSJmaWxsOiNlYjYxMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDMxNC4wNzYgMjY1LjU4NSkiLz48cGF0aCBkPSJtMCAwIDQuNDEgMjIuOTA5aC05NS4xNTRMLTk1LjA2NyAwaDMwLjU0OWMtLjExMy0uNTUxLTE4LjUyLTg5LjExLTE4LjUyLTg5LjExaDM0LjQwNUwtMzAuMDYxIDB6IiBzdHlsZT0iZmlsbDojZWI2MTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSA4MDQuMjMgMjE3LjA5KSIvPjxwYXRoIGQ9Ik0wIDBjLjQ3My0xLjk0MiAxNC45NzMtNTQuNTExIDE0Ljk3My01NC41MTFsOS42NC4wODRMNTguMzg1LjQ0OCA0NS45MDgtNjEuNzYxaDMwLjY5TDk5LjAyIDUxLjYwMmwtMzEuNTYxLTEuNDE2TDI5Ljk3NS05LjIzIDEzLjUwMiA1MC4xODdsLTI4LjE4Mi0uMDAxLTIyLjc4MS0xMTEuOTQ3aDI0Ljk5MnoiIHN0eWxlPSJmaWxsOiNlYjYxMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDk5OC40OSAyNjAuMjMyKSIvPjxwYXRoIGQ9Ik0wIDBoNDEuNTY0bDQuNDQ0IDIyLjUwOUg0LjU2NmMuMTA0LjUxMyA0LjQwMSAyMC4yNTEgNC40NzMgMjAuNjA1aDQ1LjE2Nmw0Ljc2MiAyMi45MDloLTc3LjY0NUwtNDEuNzctNDUuOTdoNzcuNzhsNC40NTkgMjIuNzk3aC00NS4xOHoiIHN0eWxlPSJmaWxsOiNlYjYxMDA7ZmlsbC1vcGFjaXR5OjE7ZmlsbC1ydWxlOm5vbnplcm87c3Ryb2tlOm5vbmUiIHRyYW5zZm9ybT0ibWF0cml4KDEuNTc3NDkgMCAwIC0xLjU3NzQ5IDg1Ny4zMSAyODUuMTAyKSIvPjxwYXRoIGQ9Ik0wIDBjLS45OTggMy41OTYtNC4wMTIgOC4wMDUtNi44NzMgMTAuNzQ5LTcuMDg0IDYuNzg3LTE4LjU0MSA4LjI0MS0yNy44OTMgMS44OTYtMy4wNDctMi4wOC01LjQxNi01LjE1Ny01Ljg5Ni02LjYwOC0uMzQ4LTEuMDU5LjIzNC0xLjI5Ni43MDctLjg4MS44ODEuNzkxIDEuNjA5IDEuNTk3IDIuNjA1IDIuMzE4IDYuMDM2IDQuMzM2IDE1LjE1NSAyLjgxMyAxOS42MzEtMy44NjUgNC40NTctNi42NTggMi43NzgtMTUuNDE3LTQuMTk1LTE5LjM5My03Ljk4NC00LjU3Mi0xOS4xNS0xLjkxMy0yMy41MiA4LjE1Mi0zLjEzOCA3LjIyNi0yLjMzIDE4LjIxNyA2LjM5MyAyNS42MDUgNS45MTIgNC45NzQgMTMuMTE5IDYuMzI1IDE5Ljc5NSA1LjM4MSAyLjk0Ny0uNDE3IDYuNDktMS43NzEgOC4wNjYtMi43MDYgMS45OTQtMS4yMDUgMi4xNzQgMS4wODItMi45ODIgMy42MzItOS44MjggNC44NjctMjMuMjcyIDQuMTY4LTMzLjIzOC0yLjUxNC0xNC40OTEtOS43My0xOC4zNS0yOS4zNDUtOC42MzctNDMuODQ3IDkuNzIxLTE0LjUxMSAyOS4zNTMtMTguMzU5IDQzLjg1NS04LjY0NEMtMS4xMjktMjMuMyAzLjUzNy0xMi42NTYgMCAwIiBzdHlsZT0iZmlsbDojZWI2MTAwO2ZpbGwtb3BhY2l0eToxO2ZpbGwtcnVsZTpub256ZXJvO3N0cm9rZTpub25lIiB0cmFuc2Zvcm09Im1hdHJpeCgxLjU3NzQ5IDAgMCAtMS41Nzc0OSAxMjc1LjU1NSAxNTIuNzE2KSIvPjwvc3ZnPg==';   /* OSSTEM IMPLANT 전체 로고 */
const ID_CH='abcdefghjkmnpqrstuvwxyz23456789';
const FONT='Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';

/* 명함 항목 — 키를 짧게 써서 링크·파일을 작게 */
const FIELDS=[
  ['n','이름','박진형',12],['en','영문 이름','Park Jinhyeong',24],['g','직급','대리',10],['b','소속','서울 강남 지점',20],
  ['i','소개 문구','성공 진료와 병원 경영을 위한\n든든한 파트너',40],
  ['m','핸드폰','010-1234-5678',16],['o','회사 전화','070-1234-5678',16],['e','이메일','name@osstem.com',40],
  ['w','홈페이지','www.osstem.com',60],['k','카카오톡 ID','osstem_kakao',30],['p','담당 제품','임플란트 · 디지털 장비',40],
  ['z','우편번호','07789',6],['a','주소','서울특별시 강서구 마곡중앙12로 3',80]
];
const STYLES={orange:'오렌지',white:'화이트'};

const newId=()=>{ const r=crypto.getRandomValues(new Uint8Array(6)); return [...r].map(x=>ID_CH[x%ID_CH.length]).join(''); };
const shortUrl=id=>HOST+'?id='+id;
/* QR 주소 — 명함 내용(사진 제외)을 주소에 담아서 등록 전에도 바로 열려요. 디자인 연구소가 c/<id>.json을 등록하면 그 내용(사진 포함)이 우선이에요 */
async function cardUrl(id,d){ const r={...d}; delete r.ph; delete r.lf; delete r.cl; return shortUrl(id)+'#d='+await pack(r); }
const digits=s=>String(s||'').replace(/[^\d+]/g,'');

/* --- QR --- */
function qrMatrix(text,ecc){
  qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];
  const q=qrcode(0,ecc||(text.length>160?'L':'M')); q.addData(text,'Byte'); q.make(); return q;
}
function qrCanvas(text,px=1000,{dark='#141416',light='#ffffff',margin=4}={}){
  const q=qrMatrix(text), n=q.getModuleCount(), cell=Math.max(2,Math.floor(px/(n+margin*2))), c=document.createElement('canvas');
  c.width=c.height=(n+margin*2)*cell; const x=c.getContext('2d');
  if(light){ x.fillStyle=light; x.fillRect(0,0,c.width,c.height); }
  x.fillStyle=dark; for(let r=0;r<n;r++) for(let k=0;k<n;k++) if(q.isDark(r,k)) x.fillRect((k+margin)*cell,(r+margin)*cell,cell,cell);
  return c;
}

/* --- 로고(OSSTEM 글자) — 한 번 불러서 여백을 잘라 두고, 색을 입혀 써요 --- */
let wmImg=null, wmBox=null; const wmTint={};
function loadLogo(){
  if(wmImg) return Promise.resolve();
  return new Promise(res=>{ const im=new Image(); im.onload=()=>{
    const c=document.createElement('canvas'); c.width=1420; c.height=642; const x=c.getContext('2d'); x.drawImage(im,0,0,c.width,c.height);
    const d=x.getImageData(0,0,c.width,c.height).data; let x0=c.width,y0=c.height,x1=0,y1=0;
    for(let y=0;y<c.height;y++) for(let k=0;k<c.width;k++) if(d[(y*c.width+k)*4+3]>8){ if(k<x0)x0=k; if(k>x1)x1=k; if(y<y0)y0=y; if(y>y1)y1=y; }
    wmBox=[x0,y0,x1-x0+1,y1-y0+1]; wmImg=c; res(); }; im.onerror=()=>res(); im.src=WM; });
}
function logo(color){
  if(!wmImg) return null; if(wmTint[color]) return wmTint[color];
  const [bx,by,bw,bh]=wmBox, c=document.createElement('canvas'); c.width=bw; c.height=bh; const x=c.getContext('2d');
  x.drawImage(wmImg,bx,by,bw,bh,0,0,bw,bh); x.globalCompositeOperation='source-in'; x.fillStyle=color; x.fillRect(0,0,bw,bh);
  return wmTint[color]=c;
}
function fit(x,text,weight,size,maxW){ let s=size; x.font=`${weight} ${s}px ${FONT}`; while(s>size*.5 && x.measureText(text).width>maxW){ s*=.95; x.font=`${weight} ${s}px ${FONT}`; } return s; }
function rrect(x,X,Y,W,H,r){ x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+W,Y,X+W,Y+H,r); x.arcTo(X+W,Y+H,X,Y+H,r); x.arcTo(X,Y+H,X,Y,r); x.arcTo(X,Y,X+W,Y,r); x.closePath(); }

/* --- QR 스티커 (1200×800 · 3:2) — 오렌지 라벨 위에 이름·소속·핸드폰·QR --- */
const STK={W:1200,H:800};
function drawSticker(c,d,{style='orange',id,url}={}){
  const W=STK.W,H=STK.H; c.width=W; c.height=H; const x=c.getContext('2d');
  const S=style==='white'
    ? {bg:'#ffffff',ink:'#1f2329',sub:'#5b6472',line:'#eb6100',ghost:'#eb61001f',qr:'#141416',accent:'#eb6100'}
    : {bg:'#ee5a24',ink:'#2a130b',sub:'#3d1d11',line:'#2a130b8c',ghost:'#00000017',qr:'#1c0d07',accent:'#2a130b'};
  x.fillStyle=S.bg; x.fillRect(0,0,W,H);
  /* 위·아래 OSSTEM 글자 — 라벨 롤처럼 톤온톤으로 */
  const L=logo(S.ghost);
  if(L){ const lw=860, lh=lw*L.height/L.width; x.drawImage(L,(W-lw)/2,26-lh*.38,lw,lh); x.drawImage(L,(W-lw)/2,H-26-lh*.62,lw,lh); }
  /* 테두리 */
  x.lineWidth=5; x.strokeStyle=S.line; rrect(x,56,150,W-112,H-300,34); x.stroke();
  /* QR — 오른쪽 */
  const qs=300, qx=W-56-40-qs, qy=150+(H-300-qs)/2;
  if(id){ const q=qrCanvas(url||shortUrl(id),qs,{dark:S.qr,light:null,margin:0}); x.imageSmoothingEnabled=false; x.drawImage(q,qx,qy,qs,qs); x.imageSmoothingEnabled=true; }
  else { x.fillStyle=S.ghost; x.fillRect(qx,qy,qs,qs); }
  /* 글 — 왼쪽 */
  const lx=118, maxW=qx-lx-50;
  const name=(d.n||'이름').trim(), rank=(d.g||'').trim();
  x.textBaseline='alphabetic'; x.fillStyle=S.ink;
  let ns=fit(x,name+(rank?'  '+rank:''),800,118,maxW); x.font=`800 ${ns}px ${FONT}`; x.fillText(name,lx,312);
  if(rank){ const nw=x.measureText(name).width; x.font=`700 ${ns*.46}px ${FONT}`; x.fillStyle=S.sub; x.fillText(rank,lx+nw+ns*.22,312); }
  if(d.b){ x.fillStyle=S.sub; const bs=fit(x,d.b,600,50,maxW); x.font=`600 ${bs}px ${FONT}`; x.fillText(d.b,lx,392); }
  const ph=(d.m||d.o||'').trim().replace(/-/g,' ');
  if(ph){ x.fillStyle=S.accent; const ps=fit(x,ph,700,86,maxW); x.font=`700 ${ps}px ${FONT}`; x.fillText(ph,lx,560); }
  return c;
}

/* --- 연락처 파일 --- */
function vcard(d){
  const e=s=>String(s||'').replace(/([,;\\])/g,'\\$1').replace(/\n/g,'\\n');
  const url=d.w?(/^https?:\/\//i.test(d.w)?d.w:'https://'+d.w):'';
  const ph=/^data:image\/jpeg;base64,/.test(d.ph||'')?d.ph.split(',')[1]:'';
  return ['BEGIN:VCARD','VERSION:3.0',`FN:${e(d.n)}`,`N:${e(d.n)};;;;`,(d.t==='doctor'?'ORG:'+e(d.b||''):'ORG:오스템임플란트'+(d.b?';'+e(d.b):'')),d.g?`TITLE:${e(d.g)}`:'',
    d.m?`TEL;TYPE=CELL:${digits(d.m)}`:'',d.o?`TEL;TYPE=WORK,VOICE:${digits(d.o)}`:'',d.e?`EMAIL:${e(d.e)}`:'',
    d.a?`ADR;TYPE=WORK:;;${e(d.a)};;;${e(d.z)};`:'',url?`URL:${url}`:'',
    (d.p||d.k)?`NOTE:${e([d.p&&'담당 제품 '+d.p,d.k&&'카카오톡 '+d.k].filter(Boolean).join(' / '))}`:'',
    ph?`PHOTO;ENCODING=b;TYPE=JPEG:${ph}`:'','END:VCARD'].filter(Boolean).join('\r\n');
}

/* --- 링크용 압축 (deflate → base64url) --- */
const b64u=by=>{ let s=''; for(let i=0;i<by.length;i+=8192) s+=String.fromCharCode(...by.subarray(i,i+8192)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function pack(obj){
  const by=new TextEncoder().encode(JSON.stringify(obj));
  if(typeof CompressionStream==='undefined') return 'j'+b64u(by);
  const z=new Uint8Array(await new Response(new Blob([by]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  return 'z'+b64u(z);
}
async function unpack(s){
  const by=unb64u(s.slice(1));
  const raw=s[0]==='z' ? new Uint8Array(await new Response(new Blob([by]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()) : by;
  return JSON.parse(new TextDecoder().decode(raw));
}
/* 빈 칸은 빼요 */
const clean=d=>{ const o={}; Object.keys(d||{}).forEach(k=>{ const v=typeof d[k]==='string'?d[k].trim():d[k]; if(v) o[k]=v; }); return o; };

const logoURL=color=>{ const l=logo(color); return l?l.toDataURL('image/png'):''; };
/* 전체 로고(OSSTEM + IMPLANT) 한 가지 색으로 — 명함 페이지 위쪽 */
const fullCache={};
function fullLogoURL(color){
  if(fullCache[color]) return Promise.resolve(fullCache[color]);
  return new Promise(res=>{ const im=new Image(); im.onload=()=>{
    const c=document.createElement('canvas'); c.width=1420; c.height=642; const x=c.getContext('2d'); x.drawImage(im,0,0,c.width,c.height);
    const d=x.getImageData(0,0,c.width,c.height).data; let x0=c.width,y0=c.height,x1=0,y1=0;
    for(let y=0;y<c.height;y++) for(let k=0;k<c.width;k++) if(d[(y*c.width+k)*4+3]>8){ if(k<x0)x0=k; if(k>x1)x1=k; if(y<y0)y0=y; if(y>y1)y1=y; }
    const o=document.createElement('canvas'); o.width=x1-x0+1; o.height=y1-y0+1; const ox=o.getContext('2d');
    ox.drawImage(c,x0,y0,o.width,o.height,0,0,o.width,o.height); ox.globalCompositeOperation='source-in'; ox.fillStyle=color; ox.fillRect(0,0,o.width,o.height);
    res(fullCache[color]=o.toDataURL('image/png')); }; im.onerror=()=>res(''); im.src=WM_FULL; });
}
window.OsstemCard={HOST,REPO,FIELDS,STYLES,STK,newId,shortUrl,cardUrl,qrCanvas,loadLogo,logoURL,fullLogoURL,drawSticker,vcard,pack,unpack,clean,digits,
  uploadUrl:'https://github.com/'+REPO+'/upload/main/c'};
})();
