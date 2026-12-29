# Encoding 속성 (FileSaveProp 개체)

파일을 저장할 때 사용할 인코딩을 지정합니다. [**저장 세부 정보** 대화 상자](../../dlg/properties/file/save_details/index)의 **인코딩** 드롭다운 목록 상자에 해당합니다.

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
cfg.FileSave.Encoding = eeEncodingUTF8;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
