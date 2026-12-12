' Serverni OYNASIZ ishga tushiradi va admin panelni brauzerda ochadi
Set shell = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")
shell.CurrentDirectory = fso.GetParentFolderName(WScript.ScriptFullName)
' 0 = oyna ko'rinmasin. Server allaqachon ishlayotgan bo'lsa, ikkinchisi o'zi to'xtaydi
shell.Run "python server.py", 0, False
WScript.Sleep 1500
shell.Run "http://localhost:8010/admin"
