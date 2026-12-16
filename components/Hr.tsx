// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Hr: React.FC<{ style?: any }> = props => (
  <hr
    {...props}
    className='border-0 border-b border-solid border-border'
    style={props.style}
  />
)

export default Hr
