# Encoding 속성 (FileProp 개체)

파일을 열 때 사용할 인코딩을 지정합니다. EmEditor가 다른 인코딩을 감지하지 않으면 이 인코딩이 사용됩니다. 구성 속성의 [**파일** 페이지](../../dlg/properties/file/index)에 있는 **여는 인코딩** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.Encoding;
object.Encoding = n;
```

### \[VBScript\]

```vbscript
n = object.Encoding
object.Encoding = n
```

## 매개 변수

`n`

[인코딩 상수](../const/const_encoding)에서 선택하거나
Windows 운영 체제에서 사용되는 코드 페이지를 지정합니다. 사용할 수 없는 인코딩을 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.File.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
