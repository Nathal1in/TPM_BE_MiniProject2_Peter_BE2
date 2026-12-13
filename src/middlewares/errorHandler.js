export default function errorHandler(err,req,res,next) {
  const codes={P2025:404,P2002:400,P2003:400,P2014:400};
  const status=codes[err.code] || err.status || 500;
  const messages={P2025:'Data not found',P2002:'Duplicate data',P2003:'Invalid relation or category still in use',P2014:'Invalid relation'};
  if(status>=500) console.error(err);
  res.status(status).json({message:status>=500?'Internal Server Error':messages[err.code]||err.message});
}
