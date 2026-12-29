# Interval 속성 (AutoSaveProp 개체)

문서를 자동으로 저장하는 간격을 분 단위로 지정합니다. 구성 속성의 [**자동 저장** 페이지](../../dlg/properties/autosave/index)에 있는 **분** 텍스트 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.Interval;
object.Interval = n;
```

### \[VBScript\]

```vbscript
n = object.Interval
object.Interval = n
```

## 매개 변수

`n`

간격을 분 단위로 지정합니다. 0이면 문서가 3초마다 저장됩니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.AutoSave.Interval = 10;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
