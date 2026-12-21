import { FileTextIcon, RefreshCwIcon, XIcon } from 'lucide-react'
import React, {
  useState, useRef, useCallback, useImperativeHandle,
} from 'react'

import type { ChangeEvent, CSSProperties } from 'react'

import Button from 'src/components/Button'
import Label from 'src/components/shared/Label'
import Text from 'src/components/Text'
import { useField } from 'src/hooks'
import { cx } from 'src/utils'

import styles from './styles.module.scss'

export type UploadProps = {
  id: string
  size?: 'normal' | 'large'
  fullWidth?: boolean
  placeholder: string
  description?: string
  buttonText?: string
  defaultFile?: File
  onUpload?: (file: File) => void
  onClear?: () => void
  disabled?: boolean
  /** "error" turns the field red and shows `errorMsg` */
  state?: 'error' | 'null'
  errorMsg?: string
  className?: string
  style?: CSSProperties
}

const isImage = (ext: string) => ext === 'png' || ext === 'jpg' || ext === 'jpeg'

const Upload = React.forwardRef(({
  id,
  size = 'normal',
  fullWidth = false,
  placeholder,
  description,
  buttonText,
  defaultFile,
  onUpload,
  onClear,
  disabled,
  state = 'null',
  errorMsg,
  className,
  style,
  ...props
}: UploadProps, ref: React.Ref<HTMLInputElement>) => {
  const [fileName, setFileName] = useState<string>(defaultFile ? defaultFile.name : '')
  const [fileUrl, setFileUrl] = useState<string | null | undefined>(defaultFile ? URL.createObjectURL(defaultFile) : '')
  const [fileExtension, setFileExtension] = useState<string>(defaultFile ? defaultFile.name.split('.').pop() || '' : '')
  const [loading, setLoading] = useState<boolean>(false)

  // the extension stays visible; only the base name gets an ellipsis when space runs out
  const extensionIndex = fileName.lastIndexOf('.')
  const fileBaseName = extensionIndex > 0 ? fileName.slice(0, extensionIndex) : fileName
  const fileNameExtension = extensionIndex > 0 ? fileName.slice(extensionIndex) : ''

  const isError = state === 'error'
  const { errorId, ariaProps } = useField(id, isError, Boolean(errorMsg))
  const errorText = (isError && errorMsg) ? (
    <Text id={errorId} color='danger' variant='microCopy' className={styles.errorMsg}>
      {errorMsg}
    </Text>
  ) : null

  const fileInput = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => fileInput.current as HTMLInputElement)
  const selectFile = () => {
    fileInput.current?.click()
  }

  const handleSelectedFile = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return

    const [file] = Array.from(e.target.files)
    if (!file) return

    setFileExtension(file.name.split('.').pop() || '')
    setFileName(file.name)
    onUpload?.(file)
    const reader = new FileReader()
    reader.onload = e => {
      setFileUrl(e?.target?.result as string)
      setLoading(false)
    }
    setLoading(true)
    reader.readAsDataURL(file)
  }, [onUpload])

  return (
    <div
      className={cx(styles.wrapper, fullWidth && styles.fullWidth, className)}
      style={style}
      {...props}
    >
      {size === 'normal' && <Label id={id} label={placeholder} className={styles.label} />}
      <div
        className={cx(
          styles.upload,
          styles[size],
          disabled && styles.disabled,
          isError && styles.error,
        )}
      >
        <input
          className={styles.uploadInput}
          type='file'
          id={id}
          ref={fileInput}
          onChange={handleSelectedFile}
          disabled={disabled}
          {...ariaProps}
        />
        <div className={styles.file}>
          {fileUrl && isImage(fileExtension) ? (
            <img src={fileUrl} alt='file-preview' />
          ) : !fileUrl ? null : <FileTextIcon />}
          {(size === 'large' && loading) && <span><RefreshCwIcon /></span>}
          {fileName ? (
            <span className={styles.fileName} title={fileName}>
              <span className={styles.fileNameBase}>{fileBaseName}</span>
              <span>{fileNameExtension}</span>
            </span>
          ) : (
            <>
              <Label
                id={id}
                label={size === 'large' ? placeholder : undefined}
                // In the large size, the error message takes the place of the description
                description={size === 'large' && errorText ? undefined : description}
                className={styles.label}
              />
              {size === 'large' && errorText}
            </>
          )}
        </div>
        {fileUrl && (
          <Button
            variant='danger'
            iconComponent={XIcon}
            iconPosition='iconOnly'
            onClick={() => {
              setFileName('')
              setFileUrl(null)
              setFileExtension('')
              if (fileInput.current) fileInput.current.value = ''
              onClear?.()
            }}
            className={styles.clearBtn}
            aria-label='Remove file'
          />
        )}
        <label className={styles.trigger} htmlFor={id}>
          {size === 'normal' ? (
            <Button
              variant={isError ? 'danger' : 'neutral'}
              onClick={selectFile}
              disabled={disabled}
              iconPosition={loading ? 'left' : undefined}
            >
              {loading ? <RefreshCwIcon /> : buttonText}
            </Button>
          ) : null}
        </label>
      </div>
      {/* In the large size it shows inside the field, or below it once a file is chosen */}
      {(size === 'normal' || fileName) && errorText}
    </div>
  )
})

export default Upload
