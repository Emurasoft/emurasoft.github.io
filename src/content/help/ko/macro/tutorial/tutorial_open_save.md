# 파일 열기, 만들기 및 저장 (튜토리얼)

## 파일을 만들려면

```javascript
editor.NewFile();
document.write( "Hello!" );
document.Save( "C:\\Test\\hello.txt" );
```

JavaScript의 문자열에서는 백슬래시를 항상 두 번씩 씁니다.

[`NewFile`](../editor/editor_newfile) 또는 [`OpenFile`](../editor/editor_openfile)을 실행한 후에는 `document`가 새 문서를 가리킵니다.

## 파일을 열려면

```javascript
strFile = "C:\\Test\\hello.txt";
if( shell.FileExists( strFile ) ) {
	editor.OpenFile( strFile, 0, eeOpenAllowNewWindow );
}
else {
	alert( strFile + " 파일이 없습니다." );
}
```

`eeOpenAllowNewWindow`를 사용하십시오. 이 플래그가 없으면 EmEditor는 현재 문서 대신 파일을 열며, 현재 문서의 변경 내용을 저장할지 묻습니다.

인코딩을 지정하려면 0 대신 `eeEncodingUTF8`과 같은 [인코딩 상수](../const/const_encoding)를 씁니다.

## 변경 내용을 저장하려면

```javascript
document.Save( document.FullName );
```

이름을 지정하지 않고 [`Save` 메서드](../document/document_save)를 호출하면 **다른 이름으로 저장** 대화 상자가 나타납니다. 새 문서에는 이 방법을 사용하십시오. 새 문서의 `FullName`은 아직 경로가 아니기 때문입니다.

```javascript
if( document.Untitled ) {
	document.Save();
}
else {
	document.Save( document.FullName );
}
```

다음 매크로는 문서를 서명(BOM)이 없는 UTF-8로 저장합니다.

```javascript
document.Encoding = eeEncodingUTF8;
document.UnicodeSignature = false;
document.Save( "C:\\Test\\utf8.txt" );
```

## 문서를 닫으려면

```javascript
document.Saved = true;
document.Close();
```

첫 번째 줄은 저장할 내용이 없다고 EmEditor에 알리므로 메시지가 나타나지 않습니다. EmEditor가 저장할지 묻게 하려면 이 줄을 빼십시오.
