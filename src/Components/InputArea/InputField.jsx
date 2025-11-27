export default function InputField ({
  label,
  valor,
  onChange,
  type,
}) {

  return (
    <div className="inputDiv">
      <p className="inputLabel">
        {label}
      </p>
      <input 
          type={type || 'text'}
          value={valor} 
          onChange={onChange}
        />
    </div>
  )
}